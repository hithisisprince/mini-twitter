import express from "express";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";
import logger from "./middlewares/logger.js";
import {globalSearch} from '../src/controllers/search.controller.js'
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: [`${process.env.CORS_ORIGIN}`],
  }),
);
app.use(express.json());
app.use(logger);

app.use("/users", userRouter);
app.use("/posts", postRouter);
app.get("/search", globalSearch);

export default app;
