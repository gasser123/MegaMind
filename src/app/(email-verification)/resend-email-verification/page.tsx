import { auth } from "@/auth";
import ResendEmailVerificationForm from "@/components/email-verification/ResendEmailVerificationForm";
import { redirect } from "next/navigation";

const ResendEmailVerificationPage = async () => {
  const session = await auth();

  if (!session?.user || !session?.user?.email) {
    redirect(`/api/auth/signin`);
  }
  const { email } = session.user;
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <h1 className="text-2xl font-bold mb-4">Resend Email Verification</h1>
      <p className="mb-6 text-muted-foreground text-center max-w-md">
        If you haven’t received your verification email, you can resend it
        below. Please check your spam folder as well.
      </p>
      <ResendEmailVerificationForm email={email} />
    </div>
  );
};

export default ResendEmailVerificationPage;
