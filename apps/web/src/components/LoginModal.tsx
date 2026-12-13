import { useEffect, useState } from "react";
import { Button, Caption, Dialog, Field, Form, Input, Note } from "line-ui";
import { useAuth } from "../auth";
import { useBrand } from "../brand";

export function LoginModal() {
  const { loginOpen, closeLogin, login } = useAuth();
  const brand = useBrand();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (loginOpen) setError("");
  }, [loginOpen]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Enter a username");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await login(username.trim(), password);
      setPassword("");
    } catch {
      setError("Invalid login or password. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={loginOpen} onClose={closeLogin} title={`Sign in to ${brand}`} width={400}>
      <Form onSubmit={submit}>
        <Field label="Login">
          <Input
            value={username}
            placeholder="username"
            aria-label="Login"
            autoComplete="username"
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
          />
        </Field>
        <Field label="Password">
          <Input
            type="password"
            value={password}
            placeholder="••••••••"
            aria-label="Password"
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        {error && <Note mode="error">{error}</Note>}
        <Button type="submit" mode="primary" stretched loading={busy} loadingLabel="Signing in…">
          Sign in
        </Button>
        <Caption>Admin access lets you edit docs and manage branches.</Caption>
      </Form>
    </Dialog>
  );
}
