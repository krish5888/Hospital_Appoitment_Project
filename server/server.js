import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";

import UserRouter from "./routes/UserRouter.js";
import AppointmentRouter from "./routes/AppointmentRouter.js";

const app = express();

app.use(express.json());

app.use(cors());

const PORT = 5004;

connectDB();

app.use("/api/user", UserRouter);

app.use("/api/appointment", AppointmentRouter);

app.listen(PORT, () => {

    console.log(`Server is running http://localhost:${PORT}`);

});