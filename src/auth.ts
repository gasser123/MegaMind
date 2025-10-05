import "server-only";
import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/prisma";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { Provider } from "next-auth/providers";
import bcrypt from "bcryptjs";
import authConfig from "./auth.config";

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

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        throw new Error("Invalid credentials.");
      }

      const userWithoutPassword = { ...user, password: undefined };
      return userWithoutPassword;
    },
  }),
  Google,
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
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers,
  session: { strategy: "jwt", maxAge: 1 * 24 * 60 * 60 },
  events: {
    async createUser({ user }) {
      const dbUser = await prisma.user.findUnique({
        where: { email: user.email! },
        include: { accounts: true },
      });

      if (
        dbUser &&
        dbUser.accounts.length > 0 &&
        dbUser.accounts[0].provider !== "credentials" &&
        !dbUser.emailVerified
      ) {
        await prisma.user.update({
          where: { email: dbUser.email },
          data: { emailVerified: new Date() },
        });
      }
    },
  },
});
