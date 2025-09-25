import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { providerMap } from "@/auth";

import CredentialsForm from "./auth/CredentialsForm";
import OAuthList from "./auth/OAuthList";

export async function LoginForm(props: {
  searchParams: { callbackUrl: string | undefined };
}) {
  return (
    <Card className="w-full max-w-md shadow-lg border-primary/20">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold text-balance">
          Sign in to your account
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Social Login Buttons */}
        <OAuthList
          providerMap={providerMap}
          searchParams={props.searchParams}
        />

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              Or sign in with email
            </span>
          </div>
        </div>

        {/* Email Login Form */}

        <CredentialsForm />

        <p className="text-xs text-center text-muted-foreground text-pretty">
          By signing in, you agree to our{" "}
          <a href="/terms" className="text-primary hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy" className="text-primary hover:underline">
            Privacy Policy
          </a>
        </p>
      </CardContent>
    </Card>
  );
}
