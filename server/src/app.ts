import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import eventsRoutes from "./routes/events.routes";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: false }));
app.use(cookieParser());

app.use("/api", eventsRoutes);

export default app;
