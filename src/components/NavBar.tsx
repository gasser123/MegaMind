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

const NavBar = () => {
  return (
    <div className="flex items-center p-4">
      <MobileSideBar />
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
