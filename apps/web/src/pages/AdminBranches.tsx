import { useEffect, useState } from "react";
import { Block, Button, Cell, Form, Input, List, ListItem, Row, Select, Tag } from "line-ui";
import { api } from "../api";
import { useAuth } from "../auth";
import { useToast } from "../toast";

export function AdminBranches() {
  const { authed } = useAuth();
  const toast = useToast();
  const [branches, setBranches] = useState<string[]>([]);
  const [defaultBranch, setDefaultBranch] = useState("main");
  const [name, setName] = useState("");
  const [from, setFrom] = useState("main");

  const load = () => {
    api
      .branches()
      .then((r) => {
        setBranches(r.branches.map((b) => b.name));
        setDefaultBranch(r.default);
        if (!r.branches.some((b) => b.name === from)) setFrom(r.default);
      })
      .catch((e) => toast.show(String(e.message), "bad"));
  };

  useEffect(load, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createBranch(name.trim(), from);
      toast.show(`Created branch ${name} from ${from}.`);
      setName("");
      load();
    } catch (e) {
      toast.show(String((e as Error).message), "bad");
    }
  };

  const remove = async (b: string) => {
    try {
      await api.deleteBranch(b);
      toast.show(`Deleted branch ${b}.`);
      load();
    } catch (e) {
      toast.show(String((e as Error).message), "bad");
    }
  };

  return (
    <Block>
      <Cell title="Branches">
        {authed && (
          <Form onSubmit={create}>
            <Row>
              <Input
                placeholder="new branch, e.g. ai/draft-pass"
                aria-label="New branch name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Select
                aria-label="Create from"
                value={from}
                onChange={setFrom}
                searchable={branches.length > 8}
                options={branches.map((b) => ({ value: b, label: `from ${b}` }))}
              />
              <Button type="submit" mode="primary" disabled={!name.trim()}>
                Create
              </Button>
            </Row>
          </Form>
        )}
      </Cell>
      <Cell flush>
        <List topLine={false}>
          {branches.map((b) => (
            <ListItem
              key={b}
              multiline
              after={
                b === defaultBranch ? (
                  <Tag>default</Tag>
                ) : (
                  authed && (
                    <Button size="s" danger onClick={() => remove(b)}>
                      Delete
                    </Button>
                  )
                )
              }
            >
              {b}
            </ListItem>
          ))}
        </List>
      </Cell>
    </Block>
  );
}
