import { useCallback, useEffect, useMemo, useState } from "react";
import { parseFrontmatter, serializeDoc, type FrontMatter } from "@spec/core";
import { Button, Code, Row, Textarea } from "line-ui";
import type { FileSuggestion } from "../api";
import { api } from "../api";
import { useToast } from "../toast";
import { applyChange, changesFor, renderTrackedHtml } from "../trackChanges";
import { rewriteDocLinks } from "../docpath";
import { nextVersion } from "../version";
import { TrackedBody, type Spot } from "./TrackedBody";

interface Props {
  path: string;
  base: string;
  content: string; // body markdown (frontmatter stripped)
  frontmatter: FrontMatter;
  suggestions: FileSuggestion[];
  readOnly?: boolean;
  onResolved: () => void;
  /** Told when the user starts/stops rewriting a change, to hold live updates. */
  onEditing: (editing: boolean) => void;
}

export function InlineChanges({ path, base, content, frontmatter, suggestions, readOnly, onResolved, onEditing }: Props) {
  const toast = useToast();
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    onEditing(editing);
    return () => onEditing(false);
  }, [editing, onEditing]);

  const changes = useMemo(
    () =>
      changesFor(
        content,
        suggestions.map((s) => ({ branch: s.branch, headMd: parseFrontmatter(s.headContent).content })),
      ),
    [content, suggestions],
  );
  const html = useMemo(() => {
    const visible = changes.filter((c) => !dismissed.includes(c.id));
    return rewriteDocLinks(renderTrackedHtml(content, visible), path, base);
  }, [content, changes, dismissed, path, base]);

  const change = changes.find((c) => c.id === spot?.id);

  const pick = useCallback((next: Spot | null) => {
    setSpot(next);
    setEditing(false);
  }, []);

  const accept = async () => {
    if (!change) return;
    setBusy(true);
    try {
      const nextBody = applyChange(content, change, editing ? editText : undefined);
      const full = serializeDoc({ ...frontmatter, version: nextVersion(frontmatter.version) }, nextBody);
      await api.acceptSuggestion(path, base, full, `Accept change from ${change.branch}`, change.branch);
      toast.show(
        <>
          Change from <Code>{change.branch}</Code> applied to <Code>{base}</Code>
        </>,
      );
      pick(null);
      onResolved();
    } catch (err) {
      toast.show(<>Could not apply: {String((err as Error).message)}</>, "bad");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = () => {
    if (!change) return;
    setEditText(change.newBlocks.join("\n\n"));
    setEditing(true);
  };
  const reject = () => {
    if (change) setDismissed((d) => [...d, change.id]);
    pick(null);
  };

  return (
    <TrackedBody html={html} path={path} spot={change ? spot : null} onSpot={pick}>
      <div>
        from <Code>{change?.branch}</Code>
      </div>
      {readOnly ? null : editing ? (
        <>
          <Textarea
            mono
            autoFocus
            rows={8}
            aria-label="New text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <Row>
            <Button size="s" mode="primary" loading={busy} onClick={accept}>
              Apply
            </Button>
            <Button size="s" disabled={busy} onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </Row>
        </>
      ) : (
        <Row>
          <Button size="s" mode="primary" loading={busy} onClick={accept}>
            Accept
          </Button>
          {change?.kind !== "del" && (
            <Button size="s" disabled={busy} onClick={startEdit}>
              Edit
            </Button>
          )}
          <Button size="s" disabled={busy} onClick={reject}>
            Reject
          </Button>
        </Row>
      )}
    </TrackedBody>
  );
}
