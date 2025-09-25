"use client";
import FacebookIcon from "../icons/FacebookIcon";
import GoogleIcon from "../icons/GoogleIcon";
import { Button } from "../ui/button";
import { useActionState } from "react";
import { OAuthLoginAction } from "@/actions/auth/login-actions";

const OAuthForm = (props: {
  provider: {
    id: string;
    name: string;
  };
  searchParams: { callbackUrl: string | undefined };
}) => {
  const { provider, searchParams } = props;
  const actionWithArgs = OAuthLoginAction.bind(
    null,
    provider.id,
    searchParams.callbackUrl
  );

  const actionState = useActionState(actionWithArgs, undefined);
  const formAction = actionState[1];
  const pending = actionState[2];
  return (
    <form action={formAction}>
      <Button
        type="submit"
        variant="outline"
        className="w-full h-12 border-border bg-white hover:bg-blue-50 transition-colors shadow-sm rounded-lg flex items-center justify-center cursor-pointer"
        disabled={pending}
      >
        {provider.name === "Google" ? (
          <GoogleIcon />
        ) : provider.name === "Facebook" ? (
          <FacebookIcon />
        ) : null}
        Sign in with {provider.name}
      </Button>
    </form>
  );
};

export default OAuthForm;
