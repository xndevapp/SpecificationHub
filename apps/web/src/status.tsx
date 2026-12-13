import { Mark, Tag, type MarkProps } from "line-ui";

export const STATUSES = ["request", "draft", "review", "stable", "deprecated", "experimental"] as const;

/** A status is told apart by shape; the accent marks the ones that need attention. */
const MARKS: Record<string, MarkProps> = {
  request: { shape: "dot", accent: true },
  draft: { shape: "empty" },
  review: { shape: "half", accent: true },
  stable: { shape: "full" },
  deprecated: { shape: "cross", muted: true },
  experimental: { shape: "slash" },
};

export function StatusMark({ status }: { status: string }) {
  return <Mark {...(MARKS[status] ?? MARKS.draft)} label={status || undefined} />;
}

export function StatusTag({ status }: { status: string }) {
  return status ? <Tag tone="strong">{status}</Tag> : null;
}
