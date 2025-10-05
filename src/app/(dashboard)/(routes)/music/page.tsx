import { auth } from "@/auth";
import MusicGeneration from "@/components/dashboard/music/MusicGeneration";
import { redirect } from "next/navigation";

const MusicPage = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect(`/api/auth/signin`);
  }
  return <MusicGeneration />;
};

export default MusicPage;
