import exprese, { Request, Response } from "express";
import cors from "cors";
import { router } from "./app/routes";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import notFound from "./app/middlewares/notFound";
const app = exprese();

app.use(exprese.json());
app.use(cors());

app.use("/api/v1", router);

app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Tour Management System Backend is running");
});

app.use(globalErrorHandler)
app.use(notFound)

export default app;
