import { auth } from "@/auth";
import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import { getApiLimitCount } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription/subscription";
import { prisma } from "@/prisma";
import { redirect } from "next/navigation";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  if (!session?.user || !session.user.email) {
    redirect(`/api/auth/signin`);
  }

  const { user } = session;
  const userData = await prisma.user.findUnique({
    where: { email: user.email ?? undefined },
    omit: {
      password: true,
    },
  });
  if (!userData) {
    throw new Error("error getting user Info");
  }
  const apiLimitCount = await getApiLimitCount(userData.id);
  const isPro = await checkSubscription(userData.id);
  return (
    <div className="h-full relative">
      <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 bg-gray-900">
        <SideBar apiLimitCount={apiLimitCount} isPro={isPro} />
      </div>
      <main className="md:pl-72">
        <NavBar />
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
