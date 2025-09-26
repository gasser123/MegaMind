import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div>
      Landing Page
      <div>
        <Link href="/api/auth/signin">
          <Button>Login</Button>
        </Link>
        <Link href="/signup">
          <Button>Register</Button>
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <Button type="submit">Sign Out</Button>
        </form>
      </div>
    </div>
  );
}
