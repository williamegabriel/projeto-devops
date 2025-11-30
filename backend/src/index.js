import express from "express";
import mysql from "mysql2";

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "123456",
  database: "locadora"
});

app.get("/filmes", (req, res) => {
  db.query("SELECT * FROM filmes", (err, results) => {
    if (err) return res.json({ erro: err });
    res.json(results);
  });
});

app.post("/filmes", (req, res) => {
  const { nome } = req.body;
  db.query("INSERT INTO filmes (nome) VALUES (?)", [nome], (err, results) => {
    if (err) return res.json({ erro: err });
    res.json({ id: results.insertId, nome });
  });
});

app.put("/filmes/:id", (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;
  db.query("UPDATE filmes SET nome = ? WHERE id = ?", [nome, id], (err) => {
    if (err) return res.json({ erro: err });
    res.json({ mensagem: "Filme atualizado" });
  });
});

app.delete("/filmes/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM filmes WHERE id = ?", [id], (err) => {
    if (err) return res.json({ erro: err });
    res.json({ mensagem: "Filme removido" });
  });
});

app.listen(3000, () => console.log("BACK-END rodando na porta 3000"));
