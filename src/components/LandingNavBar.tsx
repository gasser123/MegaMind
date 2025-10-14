"use client";

import { Montserrat } from "next/font/google";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
const font = Montserrat({
  weight: "600",
  subsets: ["latin"],
});
const LandingNavBar = () => {
  const { data: session } = useSession();
  const isSignedIn = session && session.user ? true : false;

  return (
    <nav className="p-4 bg-transparent flex items-center justify-between ">
      <Link href="/" className="flex items-center">
        <div className="relative h-8 w-8 mr-4 text-purple-600">
          <svg viewBox="0 0 640 640">
            <path
              fill="currentColor"
              d="M184 120C184 89.1 209.1 64 240 64L264 64C281.7 64 296 78.3 296 96L296 544C296 561.7 281.7 576 264 576L232 576C202.2 576 177.1 555.6 170 528C169.3 528 168.7 528 168 528C123.8 528 88 492.2 88 448C88 430 94 413.4 104 400C84.6 385.4 72 362.2 72 336C72 305.1 89.6 278.2 115.2 264.9C108.1 252.9 104 238.9 104 224C104 179.8 139.8 144 184 144L184 120zM456 120L456 144C500.2 144 536 179.8 536 224C536 239 531.9 253 524.8 264.9C550.5 278.2 568 305 568 336C568 362.2 555.4 385.4 536 400C546 413.4 552 430 552 448C552 492.2 516.2 528 472 528C471.3 528 470.7 528 470 528C462.9 555.6 437.8 576 408 576L376 576C358.3 576 344 561.7 344 544L344 96C344 78.3 358.3 64 376 64L400 64C430.9 64 456 89.1 456 120z"
            />
          </svg>
        </div>
        <h1 className={cn("text-2xl font-bold text-white ", font.className)}>
          MegaMind
        </h1>
      </Link>
      <div className="flex items-center gap-x-2">
        <Link href={isSignedIn ? "/dashboard" : "/login"}>
          <Button variant={"outline"} className="rounded-full cursor-pointer">
            Get Started
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default LandingNavBar;
