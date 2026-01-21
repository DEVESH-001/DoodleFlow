import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config"; //this config is imported from the backend-common package
import { middleware } from "./middleware";
import {
  CreateUserSchema,
  SignInSchema,
  CreateRoomSchema,
} from "@repo/common/types";

const app = express();

app.post("/signin", (req, res) => {});

app.post("/signup", (req, res) => {
  const data = CreateUserSchema.safeParse(req.body);
  if (!data.success) {
    return res.json({ message: "Incorrect credentials" });
  }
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
