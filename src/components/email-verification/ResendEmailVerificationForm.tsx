"use client";

import { useActionState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { reCreateEmailVerificationAction } from "@/actions/email-verification/verify-email-actions";

const ResendEmailVerificationForm = ({ email }: { email: string }) => {
  const action = reCreateEmailVerificationAction.bind(null, email);
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction}>
      <Button
        type="submit"
        className="w-full h-12 bg-sky-500 hover:bg-sky-500/90 text-primary-foreground font-medium shadow-md rounded-lg transition-colors cursor-pointer"
        disabled={pending}
      >
        {pending ? <Spinner /> : "Resend Verification Email"}
      </Button>
      {state && state.type === "success" && (
        <div className="rounded-md border border-green-500 bg-green-50 text-green-700 px-4 py-2 text-sm font-medium mt-2">
          {state.message}
        </div>
      )}
      {state && state.type === "error" && (
        <div className="rounded-md border border-destructive bg-destructive/10 text-destructive px-4 py-2 text-sm font-medium mt-2">
          {state.message}
        </div>
      )}
    </form>
  );
};

export default ResendEmailVerificationForm;
