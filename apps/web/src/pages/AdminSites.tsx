import { useEffect, useState } from "react";
import {
  Block,
  Button,
  Caption,
  Cell,
  Code,
  Columns,
  Field,
  Form,
  IconLock,
  Input,
  Link,
  List,
  ListItem,
  Row,
  Select,
  Tag,
  Text,
} from "line-ui";
import { api, type SiteBinding } from "../api";
import { EmptyState } from "../components/EmptyState";
import { useAuth } from "../auth";
import { useToast } from "../toast";
import { refreshMeta } from "../brand";

type Binding = { domain: string; repo: string; brand: string; visibility: "public" | "private" };
const EMPTY: Binding = { domain: "", repo: "", brand: "", visibility: "public" };

export function AdminSites() {
  const { authed, role, openLogin } = useAuth();
  const toast = useToast();
  const [sites, setSites] = useState<SiteBinding[]>([]);
  const [editing, setEditing] = useState<string | null>(null); // site id, "new", or null
  const [form, setForm] = useState<Binding>(EMPTY);

  const isAdmin = authed && role === "admin";

  const load = () => {
    api
      .sites()
      .then((r) => setSites(r.sites))
      .catch((e) => toast.show(String(e.message), "bad"));
  };

  useEffect(() => {
    if (isAdmin) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <EmptyState
        icon={<IconLock size={32} />}
        title="Settings"
        subtitle={authed ? "Administrator access required." : "Sign in as an administrator to manage domain bindings."}
        action={
          !authed && (
            <Button mode="primary" onClick={openLogin}>
              Log in
            </Button>
          )
        }
      />
    );
  }

  const startNew = () => {
    setForm(EMPTY);
    setEditing("new");
  };
  const startEdit = (s: SiteBinding) => {
    setForm({ domain: s.domain, repo: s.repo, brand: s.brand, visibility: s.visibility });
    setEditing(s.id);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing === "new") {
        await api.createSite(form);
        toast.show(`Added ${form.domain}.`);
      } else if (editing) {
        await api.updateSite(editing, form);
        toast.show(`Updated ${form.domain}.`);
      }
      refreshMeta();
      setEditing(null);
      load();
    } catch (err) {
      toast.show(String((err as Error).message), "bad");
    }
  };

  const remove = async (s: SiteBinding) => {
    try {
      await api.deleteSite(s.id);
      toast.show(`Removed ${s.domain}.`);
      refreshMeta();
      load();
    } catch (err) {
      toast.show(String((err as Error).message), "bad");
    }
  };

  const upd = (patch: Partial<Binding>) => setForm((f) => ({ ...f, ...patch }));

  return (
    <Block>
      <Cell
        title="Domain bindings"
        aside={
          editing === null && (
            <Button size="s" mode="primary" onClick={startNew}>
              Add binding
            </Button>
          )
        }
      >
        <Text>
          Map a base URL to a repository. Use a whole host (<Code>docs.example.com</Code>) or a host plus one path
          segment (<Code>docs.example.com/handbook</Code>) to serve several spaces from one domain. The request’s base
          URL selects which repo it serves.
        </Text>
      </Cell>

      {editing !== null && (
        <Cell surface title={editing === "new" ? "New binding" : "Edit binding"}>
          <Form onSubmit={submit}>
            <Columns>
              <Field label="Base URL">
                <Input
                  autoFocus
                  aria-label="Base URL"
                  placeholder="docs.example.com/space"
                  value={form.domain}
                  onChange={(e) => upd({ domain: e.target.value })}
                />
              </Field>
              <Field label="Repository (owner/name)">
                <Input
                  aria-label="Repository"
                  placeholder="owner/docs"
                  value={form.repo}
                  onChange={(e) => upd({ repo: e.target.value })}
                />
              </Field>
              <Field label="Brand (optional)">
                <Input
                  aria-label="Brand"
                  placeholder="Velt Docs"
                  value={form.brand}
                  onChange={(e) => upd({ brand: e.target.value })}
                />
              </Field>
              <Field label="Visibility">
                <Select
                  aria-label="Visibility"
                  value={form.visibility}
                  onChange={(v) => upd({ visibility: v as Binding["visibility"] })}
                  options={[
                    { value: "public", label: "public — anyone can read" },
                    { value: "private", label: "private — admin / authorized AI only" },
                  ]}
                />
              </Field>
            </Columns>
            <Row>
              <Button type="submit" mode="primary">
                {editing === "new" ? "Add" : "Save"}
              </Button>
              <Button onClick={() => setEditing(null)}>Cancel</Button>
            </Row>
          </Form>
        </Cell>
      )}

      {sites.length === 0 ? (
        <Cell>
          <Caption>No bindings yet — the server serves its environment repository on every domain.</Caption>
        </Cell>
      ) : (
        <Cell flush>
          <List topLine={false}>
            {sites.map((s) => (
              <ListItem
                key={s.id}
                multiline
                subtitle={[s.repo || "local-only", s.brand].filter(Boolean).join(" · ")}
                after={
                  <Row nowrap>
                    <Tag tone={s.visibility === "private" ? "strong" : "line"}>{s.visibility}</Tag>
                    <Button size="s" onClick={() => startEdit(s)}>
                      Edit
                    </Button>
                    <Button size="s" danger onClick={() => remove(s)}>
                      Delete
                    </Button>
                  </Row>
                }
              >
                <Link external href={`//${s.domain}`} target="_blank" title={`Open ${s.domain}`}>
                  {s.domain}
                </Link>
              </ListItem>
            ))}
          </List>
        </Cell>
      )}
    </Block>
  );
}
