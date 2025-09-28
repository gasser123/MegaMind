import { CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import jwt, { JsonWebTokenError } from "jsonwebtoken";
import { prisma } from "@/prisma";
const VerifyEmailPage = async ({
  params,
}: {
  params: Promise<{ token: string }>;
}) => {
  const { token } = await params;
  const AUTH_SECRET = process.env.AUTH_SECRET;
  if (!AUTH_SECRET) {
    console.error("AUTH_SECRET is not defined");
    throw new Error("Internal server error");
  }
  let isVerified = false;
  try {
    const { email } = jwt.verify(token, AUTH_SECRET) as {
      email: string;
    };
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new JsonWebTokenError("User not found");
    }
    if (user.emailVerified) {
      isVerified = true;
    } else {
      const verificationToken = await prisma.verificationToken.findUnique({
        where: { identifier_token: { identifier: email, token } },
      });

      if (verificationToken && verificationToken.expires > new Date()) {
        await prisma.user.update({
          where: { email },
          data: { emailVerified: new Date() },
        });
        isVerified = true;
      }
    }
  } catch (error) {
    if (!(error instanceof JsonWebTokenError)) {
      console.error("Error verifying email:", error);
    }

    isVerified = false;
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 flex flex-col items-center">
        {isVerified ? (
          <>
            <CheckCircle2 className="w-12 h-12 text-green-600 mb-4" />
            <h1 className="text-2xl font-bold mb-2 text-center">
              Email Verified!
            </h1>
            <p className="text-muted-foreground mb-6 text-center">
              Your email has been successfully verified.
            </p>
          </>
        ) : (
          <>
            <XCircle className="w-12 h-12 text-destructive mb-4" />
            <h1 className="text-2xl font-bold mb-2 text-center text-destructive">
              Verification Failed
            </h1>
            <p className="text-muted-foreground mb-6 text-center">
              The verification link is invalid or has expired. Please request a
              new verification email.
            </p>
            <Link
              href="/resend-email-verification"
              className="px-6 py-2 bg-destructive text-white rounded font-medium hover:bg-destructive/90 transition"
            >
              Resend Verification Email
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;
