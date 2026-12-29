import type { Response } from "express";

import { createJobSchema } from "./job.schemas.js";
import type { AuthenticatedRequest } from "../auth/auth.types.js";
import { prisma } from "../../lib/prisma.js";

export const getJobs = async (req: AuthenticatedRequest, res: Response) => {};

export const createJob = async (req: AuthenticatedRequest, res: Response) => {
  const data = createJobSchema.parse(req.body);

  const job = await prisma.job.create({
    data: {
      ...data,
      userId: req.user!.id,
    },
  });

  res.status(201).json({
    success: true,
    data: job,
  });
};

export const getJob = async (req: AuthenticatedRequest, res: Response) => {};

export const updateJob = async (req: AuthenticatedRequest, res: Response) => {};

export const deleteJob = async (req: AuthenticatedRequest, res: Response) => {};
