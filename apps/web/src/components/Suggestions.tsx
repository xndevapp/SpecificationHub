import { useState } from "react";
import { parseFrontmatter, serializeDoc } from "@spec/core";
import { Block, Button, Cell, Code, List, ListItem, Row, Tag } from "line-ui";
import type { FileSuggestion } from "../api";
import { api } from "../api";
import { useToast } from "../toast";
import { changesFor } from "../trackChanges";
import { nextVersion } from "../version";

interface Props {
  path: string;
  base: string;
  suggestions: FileSuggestion[];
  onResolved: () => void;
}

/** Compact panel: accept ALL changes from a given branch at once (or reject). */
export function Suggestions({ path, base, suggestions, onResolved }: Props) {
  const toast = useToast();
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [busy, setBusy] = useState("");

  const visible = suggestions.filter((s) => !dismissed.includes(s.branch));
  if (visible.length === 0) return null;

  const acceptAll = async (s: FileSuggestion) => {
    setBusy(s.branch);
    try {
      const parsed = parseFrontmatter(s.headContent);
      const content = serializeDoc(
        { ...parsed.frontmatter, version: nextVersion(parsed.frontmatter.version) },
        parsed.content,
      );
      await api.acceptSuggestion(path, base, content, `Accept all changes from ${s.branch}`, s.branch);
      toast.show(
        <>
          All changes from <Code>{s.branch}</Code> applied to <Code>{base}</Code>
        </>,
      );
      onResolved();
    } catch (e) {
      toast.show(<>Could not apply: {String((e as Error).message)}</>, "bad");
    } finally {
      setBusy("");
    }
  };

  return (
    <Block>
      <Cell
        title="Proposed changes"
        subtitle="Accept individual edits inline above, or take a whole branch at once"
        aside={<Tag tone="accent">{visible.length}</Tag>}
      />
      <Cell flush>
        <List topLine={false}>
          {visible.map((s) => {
            const n = changesFor(parseFrontmatter(s.baseContent).content, [
              { branch: s.branch, headMd: parseFrontmatter(s.headContent).content },
            ]).length;
            return (
              <ListItem
                key={s.branch}
                multiline
                subtitle={`${n} change${n === 1 ? "" : "s"}`}
                after={
                  <Row nowrap>
                    <Button
                      size="s"
                      mode="primary"
                      loading={busy === s.branch}
                      loadingLabel="Applying…"
                      disabled={!!busy}
                      onClick={() => acceptAll(s)}
                    >
                      Accept all
                    </Button>
                    <Button size="s" disabled={!!busy} onClick={() => setDismissed((d) => [...d, s.branch])}>
                      Reject
                    </Button>
                  </Row>
                }
              >
                {s.branch}
              </ListItem>
            );
          })}
        </List>
      </Cell>
    </Block>
  );
}
