import express from "express";
import userRouter from "./routes/user.route.js";
import logger from "./middlewares/logger.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);
app.use(express.json());
app.use(logger);

app.use("/users", userRouter);

export default app;