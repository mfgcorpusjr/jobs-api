import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.types.js";
import { prisma } from "../../lib/prisma.js";

export const getJobs = async (req: AuthenticatedRequest, res: Response) => {};

export const createJob = async (req: AuthenticatedRequest, res: Response) => {};

export const getJob = async (req: AuthenticatedRequest, res: Response) => {};

export const updateJob = async (req: AuthenticatedRequest, res: Response) => {};

export const deleteJob = async (req: AuthenticatedRequest, res: Response) => {};
