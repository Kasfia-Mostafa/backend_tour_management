import exprese, { Request, Response } from "express";
const app = exprese();

app.get("/", (req: Request, res: Response) => {
  res.status(200).send("Tour Management System Backend is running");
});
export default app;
