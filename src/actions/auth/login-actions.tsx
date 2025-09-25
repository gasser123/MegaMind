"use server";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
export const credentialsLoginAction = async (
  prevState: { error: string } | undefined,
  formData: FormData
) => {
  "use server";
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password" };
    }
    throw error;
  }
};

export const OAuthLoginAction = async (
  providerId: string,
  callbackUrl: string | undefined
) => {
  try {
    await signIn(providerId, {
      redirectTo: callbackUrl ?? "",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: error.cause };
    }
    throw error;
  }
};
