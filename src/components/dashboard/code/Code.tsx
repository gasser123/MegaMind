"use client";
import Heading from "@/components/Heading";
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
import { Code as CodeIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useProModal } from "@/hooks/use-pro-modal";
import toast from "react-hot-toast";
const Code = (props: {
  name: string | null;
  id: string;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  createdAt: Date;
  updatedAt: Date;
}) => {
  const router = useRouter();
  const proModal = useProModal();
  const form = useForm<conversationFormType>({
    resolver: zodResolver(conversationFormSchema),
    defaultValues: {
      prompt: "",
    },
  });
  const [messages, setMessages] = useState<EasyInputMessage[]>([]);
  const isLoading = form.formState.isSubmitting;
  const onSubmitHandler = async (data: conversationFormType) => {
    try {
      const userMessage: EasyInputMessage = {
        role: "user",
        content: data.prompt,
      };
      const newMessages = [...messages, userMessage];
      const response = await axios.post("/api/code", {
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
        title="Code Generation"
        description="Generate code using descriptive text"
        icon={CodeIcon}
        iconColor="text-green-700"
        bgColor="bg-green-700/10"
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
                        placeholder="Simple toggle button using React hooks"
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
                <ReactMarkdown
                  components={{
                    pre: ({ node, ...props }) => (
                      <div className="overflow-auto w-full my-2 bg-black/10 p-2 rounded-lg">
                        <pre {...props} />
                      </div>
                    ),
                    code: ({ node, ...props }) => (
                      <code className="bg-black/10 rounded-lg p-1" {...props} />
                    ),
                  }}
                >
                  {(message.content as string) || ""}
                </ReactMarkdown>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Code;
