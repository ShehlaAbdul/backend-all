const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.statusCode = 200;
  res.statusMessage = "OK";
  res.write("Hello World!\n");
  res.end();
});
server.listen(3000);
console.log("Server is listening on port 3000");
