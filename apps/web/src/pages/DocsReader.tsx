import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Block,
  Button,
  Caption,
  Cell,
  Code,
  Highlight,
  IconEdit,
  IconFile,
  IconPlus,
  IconSearch,
  Input,
  List,
  ListItem,
  Note,
  Prose,
  Row,
  Select,
  SideLayout,
  Spacer,
  Tag,
} from "line-ui";
import { serializeDoc, type Doc, type SearchHit, type TreeItem } from "@spec/core";
import { api, ApiError, type FileSuggestion, type NewDoc, type DeletedDoc } from "../api";
import { useAuth } from "../auth";
import { useLayout } from "../layout";
import { useToast } from "../toast";
import { useBranchParam } from "../hooks";
import { keepIfSame, useLiveChanges } from "../live";
import { useBuildVersion } from "../brand";
import { pathToSlug, slugToPath } from "../docpath";
import { useAppLink } from "../links";
import { docsHref, slugFromPath } from "../siteBase";
import { StatusTag } from "../status";
import { mdToHtml, stripLeadingH1 } from "../markdownConvert";
import { hydrateEditorImages } from "../assets";
import { Markdown } from "../components/Markdown";
import { BranchChanges } from "../components/BranchChanges";
import { InlineEditor, type EditorInitial } from "../components/InlineEditor";
import { InlineChanges } from "../components/InlineChanges";
import { Suggestions } from "../components/Suggestions";
import { DocTree, buildDocTree } from "../components/DocTree";
import { EmptyState } from "../components/EmptyState";

type Mode = "view" | "edit" | "new";

/** What the current URL points at, given the menu data loaded so far. */
type Target =
  | { kind: "wait" } // not enough loaded to tell
  | { kind: "empty" } // no documents at all
  | { kind: "missing" }
  // `source` is the branch to read from; `isNew` = proposed there, not in main yet.
  | { kind: "doc"; path: string; source: string; isNew: boolean };

export function DocsReader() {
  const { authed } = useAuth();
  const buildVersion = useBuildVersion();
  const toast = useToast();
  const { sidebarOpen, setSidebarOpen } = useLayout();
  const [branch, setBranch] = useBranchParam();
  const [branches, setBranches] = useState<string[]>(["main"]);
  const [defaultBranch, setDefaultBranch] = useState("main");
  const [baseDoc, setBaseDoc] = useState<Doc | null>(null);
  const [tree, setTree] = useState<TreeItem[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [newDocs, setNewDocs] = useState<NewDoc[]>([]);
  // path → branch for docs in the default branch that a branch proposes deleting.
  const [delByPath, setDelByPath] = useState<Record<string, string>>({});
  const [deletingDoc, setDeletingDoc] = useState(false);
  // When the open doc is a brand-new file proposed on another branch (not yet in
  // the default branch), this holds that branch; otherwise null.
  const [newDocBranch, setNewDocBranch] = useState<string | null>(null);
  const [acceptingNew, setAcceptingNew] = useState(false);
  const [treeLoaded, setTreeLoaded] = useState(false);
  // On the default branch, whether the suggestions summary (which carries
  // new-doc-on-branch info) has loaded. Until it has, a slug missing from the
  // tree may still be a pending new doc — so we wait instead of showing "not
  // found" (avoids a flash before the branch data arrives).
  const [summaryLoaded, setSummaryLoaded] = useState(false);
  const [expandedDirs, setExpandedDirs] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  const [searchedFor, setSearchedFor] = useState("");

  const [doc, setDoc] = useState<Doc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<Mode>("view");
  const [editorInit, setEditorInit] = useState<EditorInitial | null>(null);
  const [suggestions, setSuggestions] = useState<FileSuggestion[]>([]);

  const location = useLocation();
  const navigate = useNavigate();
  const branchQuery = `?branch=${encodeURIComponent(branch)}`;
  const branchView = branch !== defaultBranch;

  const slug = useMemo(() => {
    return slugFromPath(location.pathname);
  }, [location.pathname]);

  const loadBranches = useCallback(() => {
    api
      .branches()
      .then((r) => {
        setBranches((prev) => keepIfSame(prev, r.branches.map((b) => b.name)));
        setDefaultBranch(r.default);
      })
      .catch(() => {});
  }, []);

  useEffect(loadBranches, [loadBranches]);

  // Newest load wins: a slower, older response must not overwrite a newer one.
  const treeSeq = useRef(0);
  const docSeq = useRef(0);

  /** Load the menu. `quiet` updates it in place, keeping what is shown meanwhile. */
  const loadTree = useCallback(
    (quiet = false) => {
      const seq = ++treeSeq.current;
      const latest = () => seq === treeSeq.current;
      if (!quiet) setTreeLoaded(false);
      api
        .tree(branch)
        .then((r) => latest() && setTree((prev) => keepIfSame(prev, r.items)))
        .catch((e) => latest() && !quiet && setError(String(e.message ?? e)))
        .finally(() => latest() && setTreeLoaded(true));

      const showSummary = (c: Record<string, number>, news: NewDoc[], deletions: DeletedDoc[]) => {
        if (!latest()) return;
        setCounts((prev) => keepIfSame(prev, c));
        setNewDocs((prev) => keepIfSame(prev, news));
        setDelByPath((prev) => keepIfSame(prev, Object.fromEntries(deletions.map((d) => [d.path, d.branch]))));
      };
      const failed = () => {
        if (!quiet) showSummary({}, [], []);
      };
      if (branch !== defaultBranch) {
        // Branch view: the branch's tree is authoritative (no new-doc lookup).
        setNewDocs((prev) => keepIfSame(prev, []));
        setDelByPath((prev) => keepIfSame(prev, {}));
        setSummaryLoaded(true);
        api
          .changedDocs(defaultBranch, branch)
          .then((d) => showSummary(Object.fromEntries(d.paths.map((p) => [p, 1])), [], []))
          .catch(failed);
      } else {
        if (!quiet) setSummaryLoaded(false);
        api
          .suggestionSummary(branch)
          .then((r) => showSummary(r.counts, r.news ?? [], r.deletions ?? []))
          .catch(failed)
          .finally(() => latest() && setSummaryLoaded(true));
      }
    },
    [branch, defaultBranch, authed],
  );

  useEffect(() => loadTree(), [loadTree]);

  const findTarget = (): Target => {
    if (!treeLoaded) return { kind: "wait" };
    const treePaths = tree.map((t) => t.path);
    const path = slug
      ? slugToPath(slug, [...treePaths, ...newDocs.map((n) => n.path)])
      : (treePaths.find((p) => p.includes("00-introduction")) ?? treePaths[0] ?? null);
    if (path) {
      // A brand-new file proposed on a branch (in `newDocs`, absent from the
      // default branch's tree) is read from that branch and shown as new.
      const nd = treePaths.includes(path) ? undefined : newDocs.find((n) => n.path === path);
      return { kind: "doc", path, source: nd?.branch ?? branch, isNew: !!nd };
    }
    // On the default branch the doc may exist only as a pending new doc on a
    // branch — wait for the summary before declaring it missing (no flash).
    if (!branchView && !summaryLoaded) return { kind: "wait" };
    return tree.length === 0 && newDocs.length === 0 ? { kind: "empty" } : { kind: "missing" };
  };
  // Compared by value: a menu refresh that leaves the target alone reloads nothing.
  const targetKey = JSON.stringify(findTarget());

  // "branch + path" currently on screen; loading it again updates it in place.
  const shownRef = useRef("");
  const rewritingRef = useRef(false); // the user is rewriting a suggestion
  const heldRef = useRef(false); // an update arrived meanwhile

  const loadDoc = useCallback(async () => {
    const target = JSON.parse(targetKey) as Target;
    const seq = ++docSeq.current;
    const clear = () => {
      shownRef.current = "";
      setDoc(null);
      setBaseDoc(null);
      setSuggestions([]);
      setNewDocBranch(null);
    };
    if (target.kind === "wait") {
      setLoading(true);
      return;
    }
    if (target.kind !== "doc") {
      clear();
      if (target.kind === "missing") setError(`Document not found: ${slug}`);
      setLoading(false);
      return;
    }
    const { path, source, isNew } = target;
    const view = `${branch} ${path}`;
    const quiet = shownRef.current === view;
    if (quiet && rewritingRef.current) {
      heldRef.current = true;
      return;
    }
    if (!quiet) {
      clear();
      setMode("view");
      setLoading(true);
      setError("");
    }
    try {
      // Branch view diffs against the default branch only; the default branch
      // shows what every branch proposes for this doc.
      const [d, base, sugs] = await Promise.all([
        api.getDoc(source, path),
        branchView
          ? api.getDoc(defaultBranch, path).catch((e) => {
              if (e instanceof ApiError && e.status === 404) return null; // new on this branch
              throw e;
            })
          : null,
        branchView || isNew
          ? []
          : api
              .suggestions(path, branch)
              .then((r) => r.suggestions)
              .catch((e) => {
                if (quiet) throw e; // keep the ones on screen
                return [];
              }),
      ]);
      if (seq !== docSeq.current) return;
      shownRef.current = view;
      setDoc((prev) => keepIfSame(prev, d));
      setBaseDoc((prev) => keepIfSame(prev, base));
      setSuggestions((prev) => keepIfSame(prev, sugs));
      setNewDocBranch(isNew ? source : null);
      setError("");
    } catch (e) {
      if (seq !== docSeq.current) return;
      // A failed refresh keeps the page as it is, unless the doc is really gone.
      if (!quiet || (e instanceof ApiError && e.status === 404)) {
        clear();
        setError(String((e as Error).message ?? e));
      }
    }
    setLoading(false);
  }, [targetKey, slug, branch, branchView, defaultBranch, authed]);

  useEffect(() => {
    void loadDoc();
  }, [loadDoc]);

  /** Bring the menu and the open document up to date without a loading state. */
  const refresh = () => {
    loadBranches();
    loadTree(true);
    void loadDoc();
  };
  useLiveChanges(refresh);

  // Live updates wait while a suggestion is being rewritten, then catch up.
  const loadDocRef = useRef(loadDoc);
  loadDocRef.current = loadDoc;
  const onRewriting = useCallback((rewriting: boolean) => {
    rewritingRef.current = rewriting;
    if (!rewriting && heldRef.current) {
      heldRef.current = false;
      void loadDocRef.current();
    }
  }, []);

  // Opening a doc starts the PAGE from the top (a navigation) — unless the URL
  // carries a #heading anchor, in which case the hash-scroll effect below handles
  // it. The menu is decoupled from the page scroll, so its offset is untouched.
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [slug, branch]);

  // Deep link to a heading: once the doc has rendered, scroll its #anchor into
  // view (headings carry GitHub-style ids — see Markdown). Once per navigation:
  // a live update of the text must not pull the reader back to the anchor.
  const anchoredRef = useRef("");
  useEffect(() => {
    if (loading || error || !doc) return;
    const id = decodeURIComponent(location.hash.replace(/^#/, ""));
    const visit = `${location.key} ${location.hash}`;
    if (!id || anchoredRef.current === visit) return;
    anchoredRef.current = visit;
    const scroll = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
    };
    scroll();
    const t = setTimeout(scroll, 60); // retry once after late layout (fonts/images)
    return () => clearTimeout(t);
  }, [loading, error, doc, location.hash, location.key]);

  // Auto-expand the category path leading to the open document.
  useEffect(() => {
    if (!doc?.path) return;
    const parts = doc.path.split("/");
    parts.pop();
    const dirs: string[] = [];
    let p = "";
    for (const seg of parts) {
      p = p ? `${p}/${seg}` : seg;
      dirs.push(p);
    }
    setExpandedDirs((prev) => {
      const next = new Set(prev);
      let changed = false;
      for (const d of dirs) if (!next.has(d)) { next.add(d); changed = true; }
      return changed ? next : prev;
    });
  }, [doc?.path]);

  const appLink = useAppLink();
  const docLink = (p: string) => appLink(docsHref(pathToSlug(p), branchQuery), () => setSidebarOpen(false));

  const runSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) {
      setHits(null);
      return;
    }
    try {
      const r = await api.search(branch, q);
      setHits(r.hits);
      setSearchedFor(q);
    } catch (err) {
      setError(String((err as Error).message));
    }
  };
  const clearSearch = () => {
    setQuery("");
    setHits(null);
  };

  const startEdit = () => {
    if (!doc) return;
    setEditorInit({
      path: doc.path,
      frontmatter: doc.frontmatter,
      bodyHtml: hydrateEditorImages(mdToHtml(stripLeadingH1(doc.content)), doc.path),
    });
    setMode("edit");
  };
  const startNew = () => {
    setSidebarOpen(false);
    setEditorInit({
      path: "",
      frontmatter: { id: "", title: "", status: "draft", version: "0.1.0", tags: [] },
      bodyHtml: "",
    });
    setMode("new");
  };

  const acceptNewDoc = async () => {
    if (!doc || !newDocBranch) return;
    setAcceptingNew(true);
    try {
      const full = serializeDoc(doc.frontmatter, doc.content);
      await api.acceptSuggestion(doc.path, defaultBranch, full, `Add ${doc.path} from ${newDocBranch}`, newDocBranch);
      toast.show(
        <>
          Added <Code>{doc.path}</Code> to <Code>{defaultBranch}</Code>
        </>,
      );
      refresh();
    } catch (err) {
      toast.show(<>Could not add: {String((err as Error).message)}</>, "bad");
    } finally {
      setAcceptingNew(false);
    }
  };

  // When viewing the default branch, the branch (if any) proposing to delete the
  // open doc; lets us show a banner + an "Accept deletion" action.
  const delBranch = !branchView && doc ? delByPath[doc.path] : undefined;

  const acceptDeletion = async () => {
    if (!doc || !delBranch) return;
    setDeletingDoc(true);
    try {
      await api.acceptSuggestion(doc.path, defaultBranch, "", `Delete ${doc.path} from ${delBranch}`, delBranch, true);
      toast.show(
        <>
          Deleted <Code>{doc.path}</Code> from <Code>{defaultBranch}</Code>
        </>,
      );
      loadTree(true);
      navigate(docsHref("", `?branch=${encodeURIComponent(branch)}`));
    } catch (err) {
      toast.show(<>Could not delete: {String((err as Error).message)}</>, "bad");
    } finally {
      setDeletingDoc(false);
    }
  };

  const fm = doc?.frontmatter;
  // Branch view, whole-new doc: it exists on this branch but not on the default
  // branch (baseDoc fetch 404'd → null once loading settled).
  const isBranchNewDoc = branchView && !!doc && baseDoc === null && !loading && !error;
  const treePaths = useMemo(() => new Set(tree.map((t) => t.path)), [tree]);
  const sidebarItems = useMemo(
    () => [
      ...tree.map((t) => ({ path: t.path, title: t.title, status: t.status, isNew: false })),
      ...newDocs
        .filter((n) => !treePaths.has(n.path))
        .map((n) => ({ path: n.path, title: n.title, status: n.status, isNew: true })),
    ],
    [tree, newDocs, treePaths],
  );
  const treeNodes = useMemo(() => buildDocTree(sidebarItems), [sidebarItems]);
  const toggleDir = useCallback(
    (dirPath: string) =>
      setExpandedDirs((prev) => {
        const next = new Set(prev);
        if (next.has(dirPath)) next.delete(dirPath);
        else next.add(dirPath);
        return next;
      }),
    [],
  );

  const menu =
    hits !== null ? (
      <>
        <Cell>
          <Row>
            {hits.length} result{hits.length === 1 ? "" : "s"}
            <Spacer />
            <Button size="s" mode="text" onClick={clearSearch}>
              Clear
            </Button>
          </Row>
          {hits.length === 0 && <Caption>No matches for “{searchedFor}”.</Caption>}
        </Cell>
        <List topLine={false}>
          {hits.map((hit) => (
            <ListItem
              key={hit.path}
              multiline
              subtitle={<Highlight text={hit.snippet} query={searchedFor} />}
              {...appLink(docsHref(pathToSlug(hit.path), branchQuery), () => {
                clearSearch();
                setSidebarOpen(false);
              })}
            >
              <Highlight text={hit.title} query={searchedFor} />
            </ListItem>
          ))}
        </List>
      </>
    ) : sidebarItems.length > 0 ? (
      <DocTree
        nodes={treeNodes}
        currentPath={doc?.path}
        counts={counts}
        deletions={delByPath}
        expanded={expandedDirs}
        link={docLink}
        onToggle={toggleDir}
      />
    ) : (
      !error && (
        <Cell line={false}>
          <Caption>No documents.</Caption>
        </Cell>
      )
    );

  const body = () => {
    if (mode !== "view" && editorInit) {
      return (
        <InlineEditor
          initial={editorInit}
          isNew={mode === "new"}
          branch={branch}
          onCancel={() => {
            setMode("view");
            if (mode === "new") void loadDoc();
          }}
          onSaved={(savedPath) => {
            setMode("view");
            loadTree();
            navigate(docsHref(pathToSlug(savedPath), branchQuery));
            void loadDoc();
          }}
        />
      );
    }
    if (loading || !treeLoaded) return <EmptyState loading title="Loading…" />;
    if (error) {
      return <EmptyState icon={<IconSearch size={32} />} title="This document isn’t available" subtitle={error} />;
    }
    if (!doc || !fm) {
      if (sidebarItems.length > 0) {
        return (
          <EmptyState
            icon={<IconFile size={32} />}
            title="Select a document"
            subtitle="Choose a page from the menu to start reading."
          />
        );
      }
      return authed ? (
        <EmptyState
          icon={<IconFile size={32} />}
          title="No documents yet"
          subtitle="This space is empty. Create the first page to get started."
          action={
            <Button mode="primary" onClick={startNew}>
              New document
            </Button>
          }
        />
      ) : (
        <EmptyState
          icon={<IconFile size={32} />}
          title="No documentation yet"
          subtitle="This space doesn’t have any pages yet — check back later."
        />
      );
    }
    return (
      <>
        <Block>
          <Cell>
            <Row>
              <StatusTag status={String(fm.status ?? "")} />
              <Tag>v{String(fm.version ?? "0.1.0")}</Tag>
              {(newDocBranch || isBranchNewDoc) && (
                <Tag
                  tone="accent"
                  title={
                    newDocBranch
                      ? `New document proposed on ${newDocBranch}`
                      : `New on ${branch} (not in ${defaultBranch})`
                  }
                >
                  new
                </Tag>
              )}
              {Array.isArray(fm.tags) && fm.tags.map((t) => <Caption key={String(t)}>#{String(t)}</Caption>)}
              {authed && (
                <>
                  <Spacer />
                  <Button size="s" before={<IconEdit size={14} />} onClick={startEdit}>
                    Edit
                  </Button>
                </>
              )}
            </Row>
            <Caption>{doc.path}</Caption>
            {delBranch && (
              <Note
                mode="error"
                action={
                  authed && (
                    <Button size="s" danger loading={deletingDoc} loadingLabel="Deleting…" onClick={acceptDeletion}>
                      Accept deletion
                    </Button>
                  )
                }
              >
                Proposed for deletion on <Code>{delBranch}</Code>
              </Note>
            )}
            {newDocBranch && authed && (
              <Note
                mode="warning"
                action={
                  <Button size="s" mode="primary" loading={acceptingNew} loadingLabel="Adding…" onClick={acceptNewDoc}>
                    Add to {defaultBranch}
                  </Button>
                }
              >
                New document proposed on <Code>{newDocBranch}</Code>
              </Note>
            )}
          </Cell>
          <Cell roomy>
            {/* Title fallback: docs are expected to open with a `# H1` (which the
                body renders). When a doc has no leading H1, show the frontmatter
                title so the reader isn't title-less. */}
            {fm.title && !/^\s*#\s/.test(doc.content) && (
              <Prose>
                <h1>{String(fm.title)}</h1>
              </Prose>
            )}
            {branchView ? (
              <BranchChanges
                path={doc.path}
                base={defaultBranch}
                branch={branch}
                baseBody={baseDoc?.content ?? ""}
                headBody={doc.content}
                frontmatter={fm}
                onReverted={refresh}
              />
            ) : !newDocBranch && suggestions.length > 0 ? (
              <InlineChanges
                path={doc.path}
                base={branch}
                content={doc.content}
                frontmatter={fm}
                suggestions={suggestions}
                readOnly={!authed}
                onResolved={refresh}
                onEditing={onRewriting}
              />
            ) : (
              <Prose zoomImages>
                <Markdown content={doc.content} currentPath={doc.path} branch={newDocBranch ?? branch} />
              </Prose>
            )}
          </Cell>
        </Block>
        {!branchView && authed && suggestions.length > 0 && (
          <Suggestions path={doc.path} base={branch} suggestions={suggestions} onResolved={refresh} />
        )}
      </>
    );
  };

  return (
    <SideLayout
      sideTitle="Documentation"
      open={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
      sideTop={
        <>
          <Select
            aria-label="Branch"
            value={branch}
            onChange={setBranch}
            searchable={branches.length > 8}
            options={[...new Set([branch, ...branches])].map((b) => ({ value: b, label: b }))}
          />
          <form onSubmit={runSearch}>
            <Input
              enterKeyHint="search"
              placeholder="Search docs…"
              aria-label="Search docs"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </>
      }
      side={
        <>
          {menu}
          {(authed || buildVersion) && (
            <Cell line={false}>
              {authed && (
                <Button stretched before={<IconPlus size={16} />} onClick={startNew}>
                  New document
                </Button>
              )}
              {buildVersion && <Caption title="Deployed build version">build {buildVersion}</Caption>}
            </Cell>
          )}
        </>
      }
    >
      {body()}
    </SideLayout>
  );
}
