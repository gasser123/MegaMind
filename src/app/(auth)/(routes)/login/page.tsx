import { LoginForm } from "@/components/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your account",
};

const LoginPage = async (props: {
  searchParams: Promise<{ callbackUrl: string | undefined }>;
}) => {
  const searchParams = await props.searchParams;
  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="flex items-center justify-center px-4 py-12">
        <LoginForm searchParams={searchParams} />
      </main>
    </div>
  );
};

export default LoginPage;
