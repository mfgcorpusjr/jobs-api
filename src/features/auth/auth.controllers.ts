import type { Request, Response } from "express";

import type { AuthenticatedRequest } from "./auth.types.js";
import { prisma } from "../../lib/prisma.js";

export const signUp = async (req: Request, res: Response) => {};

export const signIn = async (req: Request, res: Response) => {};

export const signOut = async (req: AuthenticatedRequest, res: Response) => {};

export const refresh = async (req: Request, res: Response) => {};

export const me = async (req: AuthenticatedRequest, res: Response) => {};
