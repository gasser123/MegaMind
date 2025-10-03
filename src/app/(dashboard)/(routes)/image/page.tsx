import { auth } from "@/auth";
import ImageGeneration from "@/components/dashboard/image/ImageGeneration";
import { redirect } from "next/navigation";

const ImagePage = async () => {
  const session = await auth();
  if (!session?.user) {
    redirect(`/api/auth/signin`);
  }

  return <ImageGeneration />;
};

export default ImagePage;
