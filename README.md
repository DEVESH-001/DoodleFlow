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

## Project Setup (pnpm)

1. http-backend -> contains all the http routes and controllers
2. ws-backend -> contains all the web-socket routes and controllers

- initialize `tsconfig.json` in both http-backend and ws-backend, to avoid code duplication mannually create tsconfig.json and then we can extend it in both http-backend and ws-backend via `packages` folder from `base.json`
- note : if your using npm as a package manager then you have to write `*` in the package.json file in both http-backend and ws-backend folder to avoid any errors while running the project `"@repo/typescript-config": "*"`, star means its picking up the version from same-package instead of installing it from npm registry.
