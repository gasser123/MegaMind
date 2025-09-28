"use server";
import jwt from "jsonwebtoken";
import { prisma } from "@/prisma";
import { sendEmailVerificationLink } from "@/mail-service/email-verification";
export async function reCreateEmailVerificationAction(email: string) {
  try {
    const alreadyExistingToken = await prisma.verificationToken.findFirst({
      where: {
        identifier: email,
        type: "EMAIL_VERIFICATION",
      },
    });
    if (alreadyExistingToken) {
      await prisma.verificationToken.deleteMany({
        where: {
          identifier: email,
          type: "EMAIL_VERIFICATION",
        },
      });
    }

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
    return {
      message: "Verification email sent successfully.",
      type: "success",
    };
  } catch (error) {
    console.error("Error in ReCreateEmailVerificationAction:", error);
    return {
      message: "Error sending verification email. Please try again.",
      type: "error",
    };
  }
}
