import sqlite3 from "sqlite3";
import { open } from "sqlite";

const db = await open({
  filename: "./banco.db",
  driver: sqlite3.Database
});

await db.run(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY,
    nome TEXT,
    idade INTEGER
  )
`);

await db.run(
  "INSERT INTO usuarios (nome, idade) VALUES (?, ?)",
  ["Maria", 25]
);

await db.run(
  "INSERT INTO usuarios (nome, idade) VALUES (?, ?)",
  ["Rialisson", 19]
);

await db.run(
  "INSERT INTO usuarios (nome, idade) VALUES (?, ?)",
  ["Rubens", 30]
);

const usuarios = await db.all(
  "SELECT * FROM usuarios WHERE idade > 20"
);

console.log(usuarios);
