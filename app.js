const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use((req, res, next) => {
  req.io = io;
  next();
});
const downloadRoutes = require("./routes/download");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/", downloadRoutes);

io.on("connection", (socket) => {
  console.log("User Connected");
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
