const http = require("http");
const fs = require("fs");
const { log } = require("console");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    fs.readFile("pages/index.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  } else if (req.url === "/create" && req.method === "POST") {
      const data = []
      req.on('data', (chunk) => {
          data.push(chunk)
          console.log(chunk);
          
      })
       fs.readFile("pages/notfound.html", (err, html) => {
         res.writeHead(200, { "Content-Type": "text/html" });
         res.write(html);
         res.end();
       });
      
    } else {
       fs.readFile("pages/notfound.html", (err, html) => {
         res.writeHead(200, { "Content-Type": "text/html" });
         res.write(html);
         res.end();
       });
      
    }
      
});
server.listen(3000);
console.log("server listen to port 3000");
