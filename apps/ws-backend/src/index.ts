// https://www.npmjs.com/package/ws
import jwt from "jsonwebtoken";
import { WebSocketServer } from "ws";
import { JWT_SECRET } from "@repo/backend-common/config"; //this config is imported from the backend-common package

const ws = new WebSocketServer({ port: 8080 });

ws.on("connection", function connection(ws, request) {
  // get the room id from the query params
  const url = request.url;
  if (!url) {
    return;
  }
  const queryParams = new URLSearchParams(url.split("?")[1]); // get the query params from the url
  const token = queryParams.get("token") || "";

  // verify the token for authentication from the http-backend before allowing the ws connection
  const decoded = jwt.verify(token, JWT_SECRET) as jwt.JwtPayload;
  if (!decoded || !decoded.userId) {
    ws.close(401, "unauthorized");
    return;
  }

  ws.on("message", function message(data) {
    ws.send("pont");
  });
});
