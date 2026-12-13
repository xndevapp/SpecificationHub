import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Block,
  Button,
  Caption,
  Cell,
  Code,
  CommandMenu,
  Editable,
  IconChevronDown,
  IconImage,
  Menu,
  MenuItem,
  Note,
  Prose,
  Row,
  Spacer,
  Tag,
  TagsInput,
} from "line-ui";
import type { FrontMatter } from "@spec/core";
import { api, ApiError } from "../api";
import { assetUrl, relativizeEditorImages } from "../assets";
import { htmlToMd } from "../markdownConvert";
import { STATUSES, StatusMark } from "../status";
import { nextVersion } from "../version";
import { useToast } from "../toast";

const SLASH: { ic: ReactNode; k: string; run: () => void }[] = [
  { ic: "H2", k: "Heading", run: () => document.execCommand("formatBlock", false, "h2") },
  { ic: "H3", k: "Subheading", run: () => document.execCommand("formatBlock", false, "h3") },
  { ic: "B", k: "Bold", run: () => document.execCommand("bold") },
  { ic: "I", k: "Italic", run: () => document.execCommand("italic") },
  { ic: "•", k: "Bulleted list", run: () => document.execCommand("insertUnorderedList") },
  { ic: "1.", k: "Numbered list", run: () => document.execCommand("insertOrderedList") },
  { ic: "”", k: "Quote", run: () => document.execCommand("formatBlock", false, "blockquote") },
  { ic: "</>", k: "Code block", run: () => document.execCommand("formatBlock", false, "pre") },
  { ic: "—", k: "Divider", run: () => document.execCommand("insertHorizontalRule") },
];

function slugify(t: string): string {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "untitled";
}

export interface EditorInitial {
  path: string;
  frontmatter: FrontMatter;
  bodyHtml: string;
}

interface Props {
  initial: EditorInitial;
  isNew: boolean;
  branch: string;
  onCancel: () => void;
  onSaved: (path: string, title: string) => void;
}

export function InlineEditor({ initial, isNew, branch, onCancel, onSaved }: Props) {
  const toast = useToast();
  const titleRef = useRef<HTMLElement>(null);
  const pathRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLElement>(null);
  const pathEdited = useRef(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  const [uploading, setUploading] = useState(false);

  const [status, setStatus] = useState<string>(String(initial.frontmatter.status || "draft"));
  const [statusButton, setStatusButton] = useState<HTMLElement | null>(null); // set while its menu is open
  const [tags, setTags] = useState<string[]>(initial.frontmatter.tags ?? []);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [slash, setSlash] = useState<{ open: boolean; x: number; y: number; active: number }>({
    open: false,
    x: 0,
    y: 0,
    active: 0,
  });

  // Seed the uncontrolled contenteditable regions once.
  useEffect(() => {
    if (titleRef.current) titleRef.current.textContent = String(initial.frontmatter.title || "");
    if (bodyRef.current) bodyRef.current.innerHTML = initial.bodyHtml || "";
    if (pathRef.current) pathRef.current.textContent = initial.path || "";
    if (isNew) setTimeout(() => titleRef.current?.focus(), 40);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onTitleInput = () => {
    if (isNew && !pathEdited.current && pathRef.current && titleRef.current) {
      pathRef.current.textContent = `docs/${slugify(titleRef.current.textContent || "")}/index.md`;
    }
  };

  // ---- Image insertion ----
  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount && bodyRef.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  };
  const openImagePicker = () => {
    saveSelection();
    fileRef.current?.click();
  };
  const insertImageHtml = (path: string) => {
    bodyRef.current?.focus();
    const sel = window.getSelection();
    if (savedRange.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
    document.execCommand(
      "insertHTML",
      false,
      `<img src="${assetUrl(path)}" data-path="${path}" alt="" /><p><br></p>`,
    );
    savedRange.current = null;
  };
  const uploadAndInsert = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const { path } = await api.uploadAsset(file);
      insertImageHtml(path);
    } catch (e) {
      toast.show(e instanceof ApiError ? e.body.error : String((e as Error).message), "bad");
    } finally {
      setUploading(false);
    }
  };
  const onFilePicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) void uploadAndInsert(f);
    e.target.value = "";
  };
  const onBodyPaste = (e: React.ClipboardEvent) => {
    const item = Array.from(e.clipboardData.items).find((i) => i.type.startsWith("image/"));
    const f = item?.getAsFile();
    if (f) {
      e.preventDefault();
      saveSelection();
      void uploadAndInsert(f);
    }
  };
  const onBodyDrop = (e: React.DragEvent) => {
    const f = Array.from(e.dataTransfer.files).find((x) => x.type.startsWith("image/"));
    if (f) {
      e.preventDefault();
      const r = document.caretRangeFromPoint?.(e.clientX, e.clientY);
      if (r) savedRange.current = r;
      else saveSelection();
      void uploadAndInsert(f);
    }
  };
  const slashItems = [...SLASH, { ic: <IconImage size={16} />, k: "Image", run: openImagePicker }];

  const openSlash = () => {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const r = sel.getRangeAt(0).getClientRects()[0] || sel.getRangeAt(0).getBoundingClientRect();
    setSlash({
      open: true,
      x: r.left || 120,
      y: (r.bottom || 140) + 6,
      active: 0,
    });
  };
  const closeSlash = () => setSlash((s) => ({ ...s, open: false }));
  const applySlash = (i: number) => {
    closeSlash();
    const sel = window.getSelection();
    if (sel && sel.rangeCount) {
      sel.modify("extend", "backward", "character");
      if (sel.toString() === "/") document.execCommand("delete");
      else sel.collapseToEnd();
    }
    slashItems[i].run();
    bodyRef.current?.focus();
  };

  const onBodyKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === "/") openSlash();
  };
  const onBodyKeyDown = (e: React.KeyboardEvent) => {
    if (!slash.open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSlash((s) => ({ ...s, active: (s.active + 1) % slashItems.length }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSlash((s) => ({ ...s, active: (s.active - 1 + slashItems.length) % slashItems.length }));
    } else if (e.key === "Enter") {
      e.preventDefault();
      applySlash(slash.active);
    } else if (e.key === "Escape") {
      closeSlash();
    }
  };

  const save = async () => {
    setErr("");
    const title = (titleRef.current?.textContent || "").trim() || "Untitled";
    const path = isNew
      ? (pathRef.current?.textContent || "").trim() || `docs/${slugify(title)}/index.md`
      : initial.path;
    relativizeEditorImages(bodyRef.current, path);
    const bodyMd = htmlToMd(bodyRef.current?.innerHTML || "");
    const content = `# ${title}\n\n${bodyMd}`;
    const frontmatter: FrontMatter = {
      ...initial.frontmatter,
      id: String(initial.frontmatter.id || slugify(title)),
      title,
      status: status as FrontMatter["status"],
      version: nextVersion(initial.frontmatter.version),
      tags,
    };
    setBusy(true);
    try {
      if (isNew) await api.createDoc(branch, path, frontmatter, content);
      else await api.putDoc(branch, path, frontmatter, content);
      try {
        const res = await api.commit(branch, `Update ${path}`);
        toast.show(
          <>
            Saved — commit <Code>{res.sha.slice(0, 7)}</Code> on <Code>{res.branch}</Code>
          </>,
        );
      } catch {
        toast.show(<>Saved to branch (staged).</>);
      }
      onSaved(path, title);
    } catch (e) {
      setErr(e instanceof ApiError ? e.body.error : String((e as Error).message));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Block>
      <Cell>
        <Row>
          <Button
            size="s"
            before={<StatusMark status={status} />}
            after={<IconChevronDown size={14} />}
            aria-haspopup="menu"
            onClick={(e) => setStatusButton(e.currentTarget)}
          >
            {status}
          </Button>
          <Menu
            open={!!statusButton}
            anchor={statusButton}
            onClose={() => setStatusButton(null)}
            aria-label="Status"
            width={200}
          >
            {STATUSES.map((o) => (
              <MenuItem
                key={o}
                icon={<StatusMark status={o} />}
                checked={o === status}
                onClick={() => {
                  setStatus(o);
                  setStatusButton(null);
                }}
              >
                {o}
              </MenuItem>
            ))}
          </Menu>
          <Tag>v{String(initial.frontmatter.version || "0.1.0")}</Tag>
          <TagsInput value={tags} onChange={setTags} prefix="#" placeholder="+ tag" aria-label="Add a tag" />
          <Spacer />
          <Button size="s" onClick={onCancel} disabled={busy}>
            Cancel
          </Button>
          <Button size="s" mode="primary" loading={busy} loadingLabel="Saving…" onClick={save}>
            {isNew ? "Create & push" : "Save & push"}
          </Button>
        </Row>
        <Caption>
          <Editable
            ref={pathRef}
            enabled={isNew}
            as="span"
            aria-label="Path"
            placeholder="docs/section/index.md"
            onInput={() => {
              pathEdited.current = true;
            }}
          />
        </Caption>
        {err && <Note mode="error">{err}</Note>}
      </Cell>
      <Cell roomy>
        <Prose>
          <Editable
            as="h1"
            ref={titleRef}
            aria-label="Title"
            placeholder="Untitled document"
            onInput={onTitleInput}
          />
        </Prose>
        <Editable
          as={Prose}
          ref={bodyRef}
          aria-label="Text"
          aria-multiline
          placeholder="Start writing…  (type / for blocks)"
          onKeyUp={onBodyKeyUp}
          onKeyDown={onBodyKeyDown}
          onPaste={onBodyPaste}
          onDrop={onBodyDrop}
          onBlur={() => setTimeout(closeSlash, 150)}
        />
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFilePicked} />
        {uploading && <Caption>Uploading image…</Caption>}
      </Cell>
      <CommandMenu
        open={slash.open}
        at={slash}
        active={slash.active}
        items={slashItems.map((o) => ({ key: o.k, icon: o.ic, label: o.k }))}
        onSelect={applySlash}
        aria-label="Blocks"
      />
    </Block>
  );
}
