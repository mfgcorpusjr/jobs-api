import { z } from "zod";

import { Status } from "../../generated/prisma/enums.js";

export const getJobsQuerySchema = z.object({
  page: z.coerce
    .number({ error: "Page must be an integer." })
    .int({ error: "Page must be an integer." })
    .min(1, { error: "Page must be at least 1." })
    .default(1),
  pageSize: z.coerce
    .number({ error: "Page size must be an integer." })
    .int({ error: "Page size must be an integer." })
    .min(1, { error: "Page size must be at least 1." })
    .default(10),
  search: z
    .string({ error: "Search is invalid." })
    .trim()
    .min(1, { error: "Search is invalid." })
    .optional(),
  status: z
    .enum(Object.values(Status), { error: "Status is invalid." })
    .optional(),
});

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

export const updateJobSchema = z.object({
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
  status: z.enum(Object.values(Status), { error: "Status is required." }),
});
