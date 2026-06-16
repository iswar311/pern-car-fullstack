import express from "express";
import carRoutes from "./expressjs/server.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/v1", carRoutes);

app.get("/", (req, res) => {
    res.send("Cars API is running 🚗");
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});