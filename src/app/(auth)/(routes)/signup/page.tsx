import { SignupForm } from "@/components/signup-form";
import { Metadata } from "next";
import { providerMap } from "@/auth";
export const metadata: Metadata = {
  title: "Sign Up",
  description: "Sign Up for a new account",
};

export default async function SignupPage(props: {
  searchParams: Promise<{ callbackUrl: string | undefined }>;
}) {
  const searchParams = await props.searchParams;
  return (
    <main className="flex flex-col justify-center px-4 py-12">
      <SignupForm providerMap={providerMap} searchParams={searchParams} />
    </main>
  );
}
