import express, { type Request, type Response } from "express";
import "dotenv/config";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import authRoutes from "./features/auth/auth.routes.js";
import jobRoutes from "./features/job/job.routes.js";
import { catchAll, error } from "./middlewares/error.middlewares.js";

const app = express();

app.use(
  cors({
    credentials: true,
    origin: [],
  }),
);
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.json({
    success: true,
    service: "Jobs API",
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/jobs", jobRoutes);

app.use(catchAll);
app.use(error);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}.`);
});
