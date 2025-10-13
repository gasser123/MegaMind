import { LogOut, User } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { logoutAction } from "@/actions/auth/logout-action";
import MobileSideBar from "./MobileSideBar";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/prisma";
import { getApiLimitCount } from "@/lib/api-limit";
import { checkSubscription } from "@/lib/subscription/subscription";

const NavBar = async () => {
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
    <div className="flex items-center p-4">
      <MobileSideBar apiLimitCount={apiLimitCount} isPro={isPro} />
      <div className="w-full flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-muted"
            >
              <User className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <form action={logoutAction}>
                <Button variant={"ghost"} type="submit" className="w-ful">
                  <LogOut />
                  Sign out
                </Button>
              </form>
            </DropdownMenuItem>
            {/* Add more options here if needed */}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default NavBar;
