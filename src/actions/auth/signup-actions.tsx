"use server";

import { signIn } from "@/auth";
import {
  SignupFormSchema,
  SignupFormState,
} from "@/lib/zod/signup-form-schema";
import { prisma } from "@/prisma";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import z from "zod";

export async function signupAction(
  prevState: SignupFormState,
  formData: FormData
) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }
  const { name, email, password } = validatedFields.data;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (user) {
    return {
      errors: { email: ["A user with this email already exists."] },
    };
  }

  const SALT_ROUNDS = process.env.BCRYPT_SALT_ROUNDS
    ? parseInt(process.env.BCRYPT_SALT_ROUNDS)
    : 10;
  const pwHash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    await prisma.user.create({
      data: {
        email,
        name,
        password: pwHash,
      },
    });
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password" };
    }
    console.error("Signup error:", error);
    throw new Error("Error creating user. Please try again.");
  }
}
