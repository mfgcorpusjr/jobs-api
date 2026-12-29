import { Router } from "express";

import {
  getJobs,
  createJob,
  getJob,
  updateJob,
  deleteJob,
} from "./job.controllers.js";
import { authenticate } from "../auth/auth.middlewares.js";

const jobRoutes = Router();

jobRoutes.use(authenticate);

jobRoutes.get("/", getJobs);
jobRoutes.post("/", createJob);
jobRoutes.get("/:id", getJob);
jobRoutes.patch("/:id", updateJob);
jobRoutes.delete("/:id", deleteJob);

export default jobRoutes;
