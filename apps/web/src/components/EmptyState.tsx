import type { ReactNode } from "react";
import { Block, Loader, Placeholder } from "line-ui";

/**
 * A block that says why there is nothing to read: loading, an empty repository,
 * a missing doc, a private or unconfigured site.
 */
export function EmptyState({
  icon,
  title,
  subtitle,
  action,
  loading,
}: {
  icon?: ReactNode;
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Block>
      <Placeholder icon={loading ? <Loader /> : icon} heading={title} action={action}>
        {subtitle}
      </Placeholder>
    </Block>
  );
}
