import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Todo API is running" });
});

app.get("/api/todos", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM todos ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch todos" });
  }
});

app.post("/api/todos", async (req, res) => {
  const title = req.body.title?.trim();
  if (!title) return res.status(400).json({ error: "Task title is required" });

  try {
    const result = await pool.query(
      "INSERT INTO todos (title) VALUES ($1) RETURNING *",
      [title]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not create todo" });
  }
});

app.put("/api/todos/:id", async (req, res) => {
  const { id } = req.params;
  const title = req.body.title?.trim();
  const completed = req.body.completed;

  if (!title) return res.status(400).json({ error: "Task title is required" });
  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "Completed must be true or false" });
  }

  try {
    const result = await pool.query(
      "UPDATE todos SET title = $1, completed = $2 WHERE id = $3 RETURNING *",
      [title, completed, id]
    );
    if (!result.rowCount) return res.status(404).json({ error: "Todo not found" });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not update todo" });
  }
});

app.delete("/api/todos/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 RETURNING id",
      [req.params.id]
    );
    if (!result.rowCount) return res.status(404).json({ error: "Todo not found" });
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ error: "Could not delete todo" });
  }
});

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("Database initialization failed:", error.message);
    process.exit(1);
  });
