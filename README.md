# Building the Draw Tool

- What we are building-> a draw tool that allows users to draw on a canvas and share their drawings with other users in real-time. People can join a room, draw on the canvas, and see each other's drawings in real-time.

To build the Draw Tool, we need :

1. web-sockets
2. backend -> nodejs
3. validation library -> zod
4. frontend -> nextjs
5. For authentication, we need 2 https server
6. Database -> Postgres(neon-Db)
7. ORM -> Prisma
8. Turborepo (npx create-turbo@latest)
9. jsonwebtoken(jwt) -> for authentication

## Project Setup (pnpm)

1. http-backend -> contains all the http routes and controllers
2. ws-backend -> contains all the web-socket routes and controllers

- initialize `tsconfig.json` in both http-backend and ws-backend, to avoid code duplication mannually create tsconfig.json and then we can extend it in both http-backend and ws-backend via `packages` folder from `base.json`
- note : if your using npm as a package manager then you have to write `*` in the package.json file in both http-backend and ws-backend folder to avoid any errors while running the project `"@repo/typescript-config": "*"`, star means its picking up the version from same-package instead of installing it from npm registry.

## Note : whenever we create a package we have to export it in the package.json file

- `http-backend` -> contains all the http routes and controllers
- signUp -> /signup
- login -> /login
- createRoom -> /room
- middleware
- @types/express
- (send the token to the query params)

- ws-backend -> also needs to authenticate the user using the token sent in the query params (pnpm add jsonwebtoken @types/jsonwebtoken)
- if the token is valid then only the user should be able to join the room
- if the token is invalid then the user should not be able to join the room

`backend-common`

- it contains common code that is used in both http-backend and ws-backend
- create a common package in `packages/common` where we can add zod schema & JWT secret(pnpm add @types/node)

- create a `db` folder in `packages` folder to store all the prisma related files
- initialize prisma in the db folder (pnpm prisma init)
