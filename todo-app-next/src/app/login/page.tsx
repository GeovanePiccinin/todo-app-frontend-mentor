import LoginForm from "@/features/auth/ui/LoginForm";
import { AppContainer } from "../components/layout/AppContainer";
import ThemeToggle from "../components/layout/ThemeToggle";

export default function LoginPage() {
  return (
    <AppContainer>
      <header className="flex items-center justify-between">
        <h1 className="text-white text-3xl font-bold tracking-[0.5em]">TODO</h1>
        <ThemeToggle />
      </header>

      <LoginForm />
    </AppContainer>
  );
}
