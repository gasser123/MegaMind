import { auth } from "@/auth";
import Settings from "@/components/dashboard/settings/Settings";
import { Spinner } from "@/components/ui/spinner";
import { prisma } from "@/prisma";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const SettingsPage = async () => {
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
  return <Suspense fallback={<Spinner variant="circle" size={40} />}>
    <Settings {...userData} />
  </Suspense>;
};

export default SettingsPage;
