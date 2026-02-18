import express from "express";
import { PORT, CLIENT_URL } from "./config/env.js";
import recipeRouter from "./routes/recipe.routes.js";
import cors from "cors";
import connectDB from "./database/monbodb.js";

const app = express();
app.use(cors());
// app.use(cors({
//     origin:CLIENT_URL,
//     credentials:true
// }))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/recipes", recipeRouter);

app.get("/", (req, res) => {
  res.send("Welcome to Recipe-App Backend!");
});

app.listen(PORT, async () => {
  console.log(`server is running on http://localhost:${PORT}`);
  await connectDB();
});
