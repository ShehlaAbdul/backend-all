const http = require("http");
console.log(http);

// const server = http.createServer((req, res) => {
//     res.setHeader("Content-Type", "text/html");
//     res.statusMessage = "ok";
//     res.statusCode = 200;
//     res.write("Hello World");
//     res.end();
// })

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { 'Content-Type': 'text/html' });
//     res.write("<h1>Hello World</h1>");
//     res.end();
// });

const server = http.createServer((req, res) => {
    if (req.url == "/home") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>home page  </h1>");
    } else if (req.url == "/about") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>About Page</h1>");
    } else if (req.url == "/contact") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>contact</h1>");
    } else if (req.url == "/blog") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>Blog Page</h1>");
    } else if (req.url == "/galery") {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>gallery page</h1>");
    } else {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.write("<h1>Not Found page</h1>");
    }
 
    res.end();
});


server.listen(3000);
console.log('nodejs server at port 3000');
