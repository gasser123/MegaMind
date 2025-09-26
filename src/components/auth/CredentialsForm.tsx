"use client";

import { credentialsLoginAction } from "@/actions/auth/login-actions";
import { useActionState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import ErrorMessage from "../error/ErrorMessage";

const CredentialsForm = (props: {
  searchParams: { callbackUrl: string | undefined };
}) => {
  const actionWithArgs = credentialsLoginAction.bind(
    null,
    props.searchParams.callbackUrl
  );
  const [state, formAction, pending] = useActionState(
    actionWithArgs,
    undefined
  );
  return (
    <form className="space-y-4" action={formAction}>
      {state?.error ? <ErrorMessage message={state.error} /> : null}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          className="h-12"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Enter your password"
          required
          className="h-12"
        />
      </div>

      <Button
        type="submit"
        className="w-full h-12 bg-sky-500 hover:bg-sky-500/90 text-primary-foreground font-medium shadow-md rounded-lg transition-colors cursor-pointer"
        disabled={pending}
      >
        {pending ? <Spinner /> : "Sign In"}
      </Button>
    </form>
  );
};

export default CredentialsForm;
