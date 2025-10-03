import z from "zod";
export const conversationFormSchema = z.object({
  prompt: z.string().min(1, "prompt is required"),
});
export type conversationFormType = z.infer<typeof conversationFormSchema>;
