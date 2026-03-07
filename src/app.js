import express from "express";

import {engine} from "express-handlebars";

import {Server} from "socket.io";

import http from "http";

import productsRouter from "./routes/products.router.js";

import cartsRouter from "./routes/carts.router.js";

import viewsRouter from "./routes/views.router.js";

import ProductManager from "./managers/ProductManager.js";

const manager = new ProductManager("./src/data/products.json");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/", viewsRouter);

io.on("connection", async (socket) => {

  console.log("Cliente conectado");

  const products = await manager.getProducts();
  socket.emit("products", products);

  socket.on("newProduct", async (data) => {

    await manager.addProduct({
      ...data,
      description: "producto websocket",
      code: Date.now().toString(),
      status: true,
      stock: 10,
      category: "general",
      thumbnails: []
    });

    const updatedProducts = await manager.getProducts();

    io.emit("products", updatedProducts);
  });

});

server.listen(8080, () => {
  console.log("server escuchando puerto 8080");
});