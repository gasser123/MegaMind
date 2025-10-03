import { auth } from "@/auth";
import Code from "@/components/dashboard/code/Code";
import { prisma } from "@/prisma";
import { redirect } from "next/navigation";

const CodePage = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect(`/api/auth/signin`);
  }

  const { user } = session;
  const userData = await prisma.user.findUnique({
    where: { id: user.id, email: user.email ?? undefined },
    omit: {
      password: true,
    },
  });
  if (!userData) {
    throw new Error("error getting user Info");
  }
  return <Code {...userData} />;
};

export default CodePage;
