import { LoginForm } from "@/components/login-form";
import { Spinner } from "@/components/ui/spinner";
import { Suspense } from "react";

const LoginPage = async (props: {
  searchParams: Promise<{ callbackUrl: string | undefined }>;
}) => {
  const searchParams = await props.searchParams;
  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="flex items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[300px] w-full">
              <Spinner variant="circle" className="w-20 h-20" />
            </div>
          }
        >
          <LoginForm searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
};

export default LoginPage;
