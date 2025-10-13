"use client";
import Heading from "@/components/Heading";
import { MessageSquare } from "lucide-react";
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
import { EasyInputMessage } from "openai/resources/responses/responses.mjs";
import axios, { AxiosError } from "axios";
import Empty from "../Empty";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import UserAvatar from "../UserAvatar";
import BotAvatar from "../BotAvatar";
import { useProModal } from "@/hooks/use-pro-modal";
import toast from "react-hot-toast";
const Conversation = (props: {
  name: string | null;
  id: string;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}) => {
  const router = useRouter();
  const form = useForm<conversationFormType>({
    resolver: zodResolver(conversationFormSchema),
    defaultValues: {
      prompt: "",
    },
  });
  const proModal = useProModal();
  const [messages, setMessages] = useState<EasyInputMessage[]>([]);
  const isLoading = form.formState.isSubmitting;
  const onSubmitHandler = async (data: conversationFormType) => {
    try {
      const userMessage: EasyInputMessage = {
        role: "user",
        content: data.prompt,
      };
      const newMessages = [...messages, userMessage];
      const response = await axios.post("/api/conversation", {
        messages: newMessages,
      });
      setMessages((current) => [
        ...current,
        userMessage,
        { content: response.data, role: "assistant" },
      ]);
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
        title="Conversation"
        description="Our advanced conversation model"
        icon={MessageSquare}
        iconColor="text-violet-500"
        bgColor="bg-violet-500/10"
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
                        placeholder="How can I help you today?"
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
          {messages.length === 0 && !isLoading ? (
            <div>
              <Empty label="No conversation yet." />
            </div>
          ) : null}
          <div className="flex flex-col-reverse gap-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "p-8 w-full flex items-start gap-x-8 rounded-lg ",
                  message.role === "user"
                    ? "bg-white border border-black/10 "
                    : "bg-muted"
                )}
              >
                {message.role === "user" ? (
                  <UserAvatar {...props} />
                ) : (
                  <BotAvatar />
                )}
                <p className="text-sm">{message.content as string}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Conversation;
