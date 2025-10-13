"use client";
import Heading from "@/components/Heading";
import { VideoIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  conversationFormSchema,
  conversationFormType,
} from "@/lib/zod/conversation-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios, { AxiosError } from "axios";
import Empty from "../Empty";
import { Spinner } from "@/components/ui/spinner";
import { useProModal } from "@/hooks/use-pro-modal";
import toast from "react-hot-toast";

const VideoGeneration = () => {
  const router = useRouter();
  const proModal = useProModal();
  const form = useForm<conversationFormType>({
    resolver: zodResolver(conversationFormSchema),
    defaultValues: {
      prompt: "",
    },
  });
  const [video, setVideo] = useState<string>();
  const isLoading = form.formState.isSubmitting;
  const onSubmitHandler = async (data: conversationFormType) => {
    try {
      setVideo(undefined);

      const response = await axios.post("/api/video", data);
      setVideo(response.data);
      form.reset();
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 403) {
        proModal.onOpen();
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      router.refresh();
    }
  };
  return (
    <div>
      <Heading
        title="Video Generation"
        description="Turn your Prompt into Video"
        icon={VideoIcon}
        iconColor="text-orange-700"
        bgColor="bg-orange-700/10"
      />
      <div className="px-4 lg:px-8">
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmitHandler)}
              className="rounded-lg border w-full p-4 px-3 md:px-6 focus-within:shadow-sm grid grid-cols-12 gap-2"
            >
              <FormField
                name="prompt"
                render={({ field }) => (
                  <FormItem className="col-span-12 lg:col-span-10">
                    <FormControl className="m-0 p-0">
                      <Input
                        className="border-0 outline-none focus-visible:ring-0 focus-visible:ring-transparent"
                        disabled={isLoading}
                        placeholder="Batman on top of a building"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button
                className="col-span-12 lg:col-span-2 w-full"
                disabled={isLoading}
                type="submit"
              >
                Generate
              </Button>
            </form>
          </Form>
        </div>
        <div className="space-y-4 mt-4 ">
          {isLoading && (
            <div className="p-15 rounded-lg w-full flex flex-col items-center justify-center bg-muted gap-y-1">
              <Spinner variant="circle" />
              <p className="text-sm text-muted-foreground">
                MegaMind is thinking...
              </p>
            </div>
          )}
          {!video && !isLoading ? (
            <div>
              <Empty label="No video generated yet" />
            </div>
          ) : null}
          {video ? (
            <video
              controls
              className="w-full mt-8 aspect-video rounded-lg border bg-black"
            >
              <source src={video} />
            </video>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default VideoGeneration;
