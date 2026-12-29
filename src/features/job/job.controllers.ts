import type { Response } from "express";

import {
  getJobsQuerySchema,
  createJobSchema,
  updateJobSchema,
} from "./job.schemas.js";
import type { AuthenticatedRequest } from "../auth/auth.types.js";
import { prisma } from "../../lib/prisma.js";
import type {
  JobWhereInput,
  JobWhereUniqueInput,
} from "../../generated/prisma/models.js";
import { NotFoundError } from "../../utils/error.js";

export const getJobs = async (req: AuthenticatedRequest, res: Response) => {
  const { page, pageSize, search, status } = getJobsQuerySchema.parse(
    req.query,
  );

  const where: JobWhereInput = {
    userId: req.user!.id,
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { company: { contains: search, mode: "insensitive" } },
      ],
    }),
    ...(status && {
      status,
    }),
  };

  const [jobs, totalItems] = await prisma.$transaction([
    prisma.job.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.job.count({
      where,
    }),
  ]);

  res.json({
    success: true,
    data: jobs,
    metadata: {
      totalItems,
      totalPage: Math.ceil(totalItems / pageSize),
      page,
      pageSize,
    },
  });
};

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

export const getJob = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  const job = await prisma.job.findUnique({
    where: {
      id: id as string,
      userId: req.user!.id,
    },
  });

  if (!job) {
    throw new NotFoundError("No job found.");
  }

  res.json({
    success: true,
    data: job,
  });
};

export const updateJob = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  const where: JobWhereUniqueInput = {
    id: id as string,
    userId: req.user!.id,
  };

  const existingJob = await prisma.job.findUnique({
    where,
  });

  if (!existingJob) {
    throw new NotFoundError("No job found.");
  }

  const data = updateJobSchema.parse(req.body);

  const job = await prisma.job.update({
    data,
    where,
  });

  res.json({
    success: true,
    data: job,
  });
};

export const deleteJob = async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;

  const where: JobWhereUniqueInput = {
    id: id as string,
    userId: req.user!.id,
  };

  const existingJob = await prisma.job.findUnique({
    where,
  });

  if (!existingJob) {
    throw new NotFoundError("No job found.");
  }

  await prisma.job.delete({
    where,
  });

  res.json({
    success: true,
    message: "Job deleted.",
  });
};
