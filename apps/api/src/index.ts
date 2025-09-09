import express from "express";
import websiteRouter from "./routes/website.routes.js";


const app = express();

app.use(express.json());



app.use("/api/v1/website", websiteRouter);

app.listen(3000, () => {
  console.log("API server is running on http://localhost:3000");
})