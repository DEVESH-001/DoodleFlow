import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config"; //this config is imported from the backend-common package
import { middleware } from "./middleware";
import {
  CreateUserSchema,
  SignInSchema,
  CreateRoomSchema,
} from "@repo/common/types";
import { prismaClient } from "@repo/db/client";

const app = express();

app.post("/signin", (req, res) => {
  const data = SignInSchema.safeParse(req.body);
  if (!data.success) {
    res.json({ message: "Incorrect credentials" });
    return;
  }
  //
});

app.post("/signup", (req, res) => {
  const data = CreateUserSchema.safeParse(req.body);
  if (!data.success) {
    res.json({ message: "Incorrect credentials" });
    return;
  }
  // create user in db
  const user = prismaClient.user.create({
    data: {
      // email: data.data.email,
      password: data.data.password,
    },
  });
});

app.post("/room", middleware, (req, res) => {
  const data = CreateRoomSchema.safeParse(req.body); //validate the req body
  if (!data.success) {
    res.json({ message: "Incorrect room name" });
  }
  return;
  // create room in db
});

app.listen(3001, () => {
  console.log("listening on port 3001");
});
