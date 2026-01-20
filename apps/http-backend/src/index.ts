import express from "express";
import jwt from "jsonwebtoken";
import zod from "zod";
import { JWT_SECRET } from "./config";
import { middleware } from "./middleware";

const app = express();

app.post("/signin", (req, res) => {});

app.post("/signup", (req, res) => {
  const userId = 1;
  const token = jwt.sign({ userId }, JWT_SECRET);
  res.send(token);
});

app.post("/room", middleware, (req, res) => {
  res.send("room");
});

app.listen(3001, () => {
  console.log("listening on port 3001");
});
