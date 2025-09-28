"use server";

import { signIn } from "@/auth";
import {
  SignupFormSchema,
  SignupFormState,
} from "@/lib/zod/signup-form-schema";
import { prisma } from "@/prisma";
import bcrypt from "bcryptjs";
import z from "zod";
import jwt from "jsonwebtoken";
import { sendEmailVerificationLink } from "@/mail-service/email-verification";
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

  await prisma.user.create({
    data: {
      email,
      name,
      password: pwHash,
    },
  });
  const AUTH_SECRET = process.env.AUTH_SECRET;
  if (!AUTH_SECRET) {
    throw new Error("Error sending verification email. Please try again.");
  }
  const token = jwt.sign({ email }, AUTH_SECRET, { expiresIn: "24h" });

  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  await prisma.verificationToken.create({
    data: {
      token,
      expires,
      identifier: email,
      type: "EMAIL_VERIFICATION",
    },
  });
  const verificationLink = `${process.env.FRONTEND_URL}/verify-email/${token}`;
  await sendEmailVerificationLink(email, verificationLink);
  await signIn("credentials", {
    email,
    password,
    redirectTo: "/",
  });
}
