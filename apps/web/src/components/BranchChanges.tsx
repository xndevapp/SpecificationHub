import { useMemo, useState } from "react";
import type { FrontMatter } from "@spec/core";
import { Button, Code, Prose, Row } from "line-ui";
import { api } from "../api";
import { useAuth } from "../auth";
import { useToast } from "../toast";
import { Markdown } from "./Markdown";
import { TrackedBody, type Spot } from "./TrackedBody";
import { rewriteDocLinks } from "../docpath";
import { applyChanges, changesFor, renderTrackedHtml } from "../trackChanges";
import { nextVersion } from "../version";

interface Props {
  path: string;
  base: string; // default branch (main)
  branch: string; // the branch being viewed
  baseBody: string; // main's body
  headBody: string; // this branch's body
  frontmatter: FrontMatter; // this branch's frontmatter
  onReverted: () => void;
}

/**
 * Branch view: shows how THIS branch differs from the default branch (main),
 * inline (track-changes). Clicking a change offers "Revert" — restore main's
 * version for that change on this branch.
 */
export function BranchChanges({ path, base, branch, baseBody, headBody, frontmatter, onReverted }: Props) {
  const { authed } = useAuth();
  const toast = useToast();
  // Whole-new document on this branch (nothing to diff against in the base
  // branch): show the content normally — the "NEW" badge lives in the header.
  const isNewDoc = baseBody.trim() === "" && headBody.trim() !== "";
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [busy, setBusy] = useState(false);

  const changes = useMemo(
    () => changesFor(baseBody, [{ branch, headMd: headBody }]),
    [baseBody, headBody, branch],
  );
  const html = useMemo(() => {
    const visible = changes.filter((c) => !dismissed.includes(c.id));
    return rewriteDocLinks(renderTrackedHtml(baseBody, visible), path, branch);
  }, [baseBody, changes, dismissed, path, branch]);

  const change = changes.find((c) => c.id === spot?.id);

  const revert = async () => {
    if (!change) return;
    setBusy(true);
    try {
      // This branch = main + all its changes; reverting one = keep all the others.
      const newBody = applyChanges(baseBody, changes.filter((x) => x.id !== change.id));
      await api.putDoc(branch, path, { ...frontmatter, version: nextVersion(frontmatter.version) }, newBody);
      await api.commit(branch, `Revert ${path} change to ${base}`);
      toast.show(
        <>
          Reverted to <Code>{base}</Code> on <Code>{branch}</Code>
        </>,
      );
      setSpot(null);
      onReverted();
    } catch (e) {
      toast.show(<>Could not revert: {String((e as Error).message)}</>, "bad");
    } finally {
      setBusy(false);
    }
  };
  const dismiss = () => {
    if (change) setDismissed((d) => [...d, change.id]);
    setSpot(null);
  };

  if (isNewDoc) {
    return (
      <Prose zoomImages>
        <Markdown content={headBody} currentPath={path} branch={branch} />
      </Prose>
    );
  }

  return (
    <TrackedBody html={html} path={path} spot={authed && change ? spot : null} onSpot={setSpot}>
      <Row>
        <Button size="s" loading={busy} loadingLabel="Reverting…" onClick={revert}>
          Revert
        </Button>
        <Button size="s" disabled={busy} onClick={dismiss}>
          Dismiss
        </Button>
      </Row>
    </TrackedBody>
  );
}
