import { LoginForm } from "@/components/login-form";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="flex items-center justify-center px-4 py-12">
        <LoginForm />
      </main>
    </div>
  );
};

export default LoginPage;
