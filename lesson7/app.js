const http = require("http");
const fs = require("fs");
const path = require("path");
// console.log(http);

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    fs.readFile("pages/index.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  } else if (req.url === "/create" && req.method === "GET") {
    fs.readFile("pages/form.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  } else if (req.url === "/create" && req.method === "POST") {
    const data = [];
    req.on("data", (chunk) => {
      data.push(chunk);
    });
    req.on("end", () => {
      const result = Buffer.concat(data).toString();
      const parseData = result.split("=")[1];
      fs.appendFile("./pages/fullname.txt" + "\n", parseData, (err) => {
        if (err) {
          console.log(err);
        } else {
          fs.readFile("pages/form.html", (err, html) => {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.write(html);
            res.end();
          });
        }
      });
      console.log(result);
    });
  } else if (req.url === "/about") {
    fs.readFile("pages/about.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  } else if (req.url === "/contact") {
    fs.readFile("pages/contact.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  } else {
    fs.readFile("pages/notFound.html", (err, html) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write(html);
      res.end();
    });
  }
});

// if (req.url.startWith("/css") || req.url.startWith("/fontawesome")) {
// }

server.listen(3000);
console.log("nodejs server at port 3000");
