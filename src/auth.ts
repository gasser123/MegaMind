import "server-only";
import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/prisma";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import { Provider } from "next-auth/providers";
import bcrypt from "bcryptjs";

const providers: Provider[] = [
  Credentials({
    credentials: {
      email: {
        type: "email",
        label: "Email",
        placeholder: "johndoe@gmail.com",
      },
      password: {
        type: "password",
        label: "Password",
        placeholder: "*****",
      },
    },
    authorize: async (credentials) => {
      let user = null;
      if (
        !credentials?.email ||
        !credentials?.password ||
        !(
          typeof credentials.email === "string" &&
          typeof credentials.password === "string"
        )
      ) {
        throw new Error("Invalid credentials.");
      }

      const { email, password } = credentials;

      user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user || !user.password) {
        throw new Error("Invalid credentials.");
      }

      const isPasswordValid = bcrypt.compareSync(password, user.password);

      if (!isPasswordValid) {
        throw new Error("Invalid credentials.");
      }

      const userWithoutPassword = { ...user, password: undefined };
      return userWithoutPassword;
    },
  }),
  Google,
  Facebook,
];

export const providerMap = providers
  .map((provider) => {
    if (typeof provider === "function") {
      const providerData = provider();
      return { id: providerData.id, name: providerData.name };
    } else {
      return { id: provider.id, name: provider.name };
    }
  })
  .filter((provider) => provider.id !== "credentials");

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers,
  pages: {
    signIn: "/login",
  },
});
