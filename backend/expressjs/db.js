import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new pg.Pool({
    user: "postgres",
    host: "localhost",
    database: "carsdb",
    password: "your_password",
    port: 5432
});

export default pool;