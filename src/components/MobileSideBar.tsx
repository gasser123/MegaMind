"use client";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./ui/sheet";
import SideBar from "./SideBar";

const MobileSideBar = ({
  apiLimitCount,
  isPro = false,
}: {
  apiLimitCount: number;
  isPro: boolean;
}) => {
  return (
    <Sheet>
      <SheetTrigger className="md:hidden">
        <Menu />
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <SideBar apiLimitCount={apiLimitCount} isPro={isPro} />
      </SheetContent>
      <SheetTitle className="sr-only">menu</SheetTitle>
    </Sheet>
  );
};

export default MobileSideBar;
