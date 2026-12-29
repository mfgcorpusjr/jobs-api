import { z } from "zod";

export const createJobSchema = z.object({
  title: z
    .string({ error: "Title is required." })
    .trim()
    .min(1, { error: "Title is required." })
    .max(191, { error: "Title cannot exceed more than 191 characters." }),
  company: z
    .string({ error: "Company is required." })
    .trim()
    .min(1, { error: "Company is required." })
    .max(191, { error: "Company cannot exceed more than 191 characters." }),
});
