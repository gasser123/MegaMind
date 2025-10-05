import { auth } from "@/auth";
import VideoGeneration from "@/components/dashboard/video/VideoGeneration";
import { redirect } from "next/navigation";

const VideoPage = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect(`/api/auth/signin`);
  }
  return <VideoGeneration />;
};

export default VideoPage;
