import express from "express";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import router from "./router.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, ".env") });

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/v1", router);

app.get("/", (req, res) => {
  res.send("Cars API is running");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
