const server = require("./http");

const PORT = process.env.PORT || 3000;
server.listen(PORT, "0.0.0.0", () => {
  console.log("Havoc is listening on " + PORT);
});
