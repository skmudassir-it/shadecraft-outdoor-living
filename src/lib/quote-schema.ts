import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().optional(),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().min(10, "Please tell us a little more (10+ characters)"),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
