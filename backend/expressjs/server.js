import express from "express";

const router = express.Router();

let cars = [];

router.get("/cars", (req, res) => {
    res.json(cars);
});
export default router;