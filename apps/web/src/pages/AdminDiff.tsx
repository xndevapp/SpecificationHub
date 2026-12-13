import { useEffect, useRef, useState } from "react";
import { serializeDoc, type DiffFile } from "@spec/core";
import {
  Block,
  Button,
  Cell,
  Code,
  DiffCount,
  DiffView,
  Disclosure,
  IconCheck,
  Loader,
  Placeholder,
  Row,
  Select,
  Spacer,
  Tag,
} from "line-ui";
import { api } from "../api";
import { useAuth } from "../auth";
import { keepIfSame, useLiveChanges } from "../live";
import { useToast } from "../toast";

export function AdminDiff() {
  const { authed } = useAuth();
  const toast = useToast();
  const [branches, setBranches] = useState<string[]>(["main"]);
  const [base, setBase] = useState("main");
  const [head, setHead] = useState("");
  const [files, setFiles] = useState<DiffFile[] | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string>(""); // path being accepted, or "*" for all

  const loadBranches = async () => {
    const r = await api.branches();
    const names = r.branches.map((b) => b.name);
    setBranches((prev) => keepIfSame(prev, names));
    setBase(r.default);
    // Keep the chosen branch while it exists; otherwise open the first one.
    setHead((h) => (h && names.includes(h) ? h : (names.find((n) => n !== r.default) ?? "")));
  };

  useEffect(() => {
    loadBranches().catch((e) => toast.show(String(e.message), "bad"));
  }, []);

  // Newest load wins: a slower, older response must not overwrite a newer one.
  const seqRef = useRef(0);

  /** Load the diff. `quiet` updates the list in place, keeping files expanded. */
  const run = async (quiet = false) => {
    const seq = ++seqRef.current;
    if (!quiet) {
      setFiles(null);
      setOpen(new Set()); // collapsed by default
    }
    if (!head || head === base) return;
    try {
      // Only docs that meaningfully changed (ignores auto-version/whitespace).
      const d = await api.diff(base, head);
      if (seq === seqRef.current) setFiles((prev) => keepIfSame(prev, d.files));
    } catch (e) {
      if (seq === seqRef.current && !quiet) toast.show(String((e as Error).message), "bad");
    }
  };

  useLiveChanges(() => {
    loadBranches().catch(() => {});
    void run(true);
  });

  // Re-run whenever the branch pair changes.
  useEffect(() => {
    void run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, head]);

  const toggle = (path: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });

  const acceptOne = async (path: string, status: string) => {
    if (status === "D") {
      // Deletion proposed on the branch — remove it from base.
      await api.acceptSuggestion(path, base, "", `Delete ${path} from ${head}`, head, true);
      return;
    }
    const d = await api.getDoc(head, path);
    await api.acceptSuggestion(path, base, serializeDoc(d.frontmatter, d.content), `Accept ${path} from ${head}`, head);
  };

  const accept = async (path: string, status: string) => {
    setBusy(path);
    try {
      await acceptOne(path, status);
      toast.show(
        <>
          Accepted <Code>{path}</Code> into <Code>{base}</Code>
        </>,
      );
      await run(true);
    } catch (e) {
      toast.show(String((e as Error).message), "bad");
    } finally {
      setBusy("");
    }
  };

  // "Accept all" applies the whole branch's content into base in ONE commit
  // (status/tags included, version re-stamped). It does NOT merge or touch the
  // branch's PR (individual accepts already commit to base, so the PR usually
  // diverged) and it leaves the branch in place — delete it from Branches if
  // you want. After it runs the branch simply shows no remaining changes.
  const acceptAll = async () => {
    if (!files || files.length === 0) return;
    const branch = head;
    setBusy("*");
    try {
      const r = await api.acceptAll(base, branch, `Accept all changes from ${branch}`);
      toast.show(
        <>
          Accepted {r.count} document{r.count === 1 ? "" : "s"} from <Code>{branch}</Code> into{" "}
          <Code>{base}</Code>
        </>,
      );
      await run(true);
    } catch (e) {
      toast.show(String((e as Error).message), "bad");
    } finally {
      setBusy("");
    }
  };

  return (
    <Block>
      <Cell title="Review changes">
        <Row>
          <Select
            aria-label="Branch to review"
            placeholder="Branch…"
            value={head}
            onChange={setHead}
            searchable={branches.length > 8}
            options={branches.filter((b) => b !== base).map((b) => ({ value: b, label: b }))}
          />
          <span>
            → into <Code>{base}</Code>
          </span>
          {authed && (
            <>
              <Spacer />
              <Button
                mode="primary"
                loading={busy === "*"}
                loadingLabel="Accepting…"
                disabled={!files || files.length === 0 || !!busy}
                onClick={acceptAll}
              >
                Accept all
              </Button>
            </>
          )}
        </Row>
      </Cell>
      {!files && head && <Placeholder icon={<Loader />} heading="Loading…" />}
      {files && files.length === 0 && (
        <Placeholder icon={<IconCheck size={32} />} heading="Nothing to review">
          No changes between <Code>{head}</Code> and <Code>{base}</Code>.
        </Placeholder>
      )}
      {files && files.length > 0 && (
        <Cell flush line={false}>
          {files.map((f) => (
            <Disclosure
              key={f.path}
              title={f.path}
              before={<Tag tone={f.status === "D" ? "negative" : f.status === "A" ? "accent" : "line"}>{f.status}</Tag>}
              meta={<DiffCount added={f.additions} removed={f.deletions} />}
              open={open.has(f.path)}
              onToggle={() => toggle(f.path)}
              action={
                authed && (
                  <Button
                    size="s"
                    danger={f.status === "D"}
                    loading={busy === f.path}
                    loadingLabel="Accepting…"
                    disabled={!!busy}
                    onClick={() => accept(f.path, f.status)}
                  >
                    {f.status === "D" ? "Accept delete" : "Accept"}
                  </Button>
                )
              }
            >
              <DiffView patch={f.patch} />
            </Disclosure>
          ))}
        </Cell>
      )}
    </Block>
  );
}
