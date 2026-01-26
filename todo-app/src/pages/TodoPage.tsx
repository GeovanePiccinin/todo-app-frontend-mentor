import { useAuth } from "../auth/useAuth";

export default function TodoPage() {
  const { user, logout } = useAuth();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Welcome</h1>
      <p>You are logged in as {user?.email}</p>
      <button onClick={logout}>Logout</button>
    </main>
  );
}
