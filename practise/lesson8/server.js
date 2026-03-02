const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = 3000;

// middlEware
app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, "pages")));

// home page

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "pages/home.html"));
});
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "pages/about.html"));
});

// register
app.get("/create", (req, res) => {
  res.sendFile(path.join(__dirname, "pages/register.html"));
});

// reg-post
app.post("/create", (req, res) => {
  const { email, password } = req.body;

  fs.readFile("fullname.txt", "utf8", (err, data) => {
    const lines = data ? data.split("\n").filter((l) => l) : [];

    // eyni email var mı?
    if (lines.find((line) => line.split("=")[0] === email)) {
      return res.send("User already exists! <a href='/create'>Try again</a>");
    }

    // fayla yaz
    fs.appendFile(
      "fullname.txt",
      `${email},${password}\n`,
      (err) => {
        if (err) {
          console.log(err);
          return res.send("Error saving user!");
        }
        res.redirect("/login"); // register → login page
      }
    );
  });
});
// LOGIN
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "pages/login.html"));
});
// login POST
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  fs.readFile("fullname.txt", "utf8", (err, data) => {
    if (err) {
      console.log(err);
      return res.send("Error reading users!");
    }

    const lines = data.split("\n").filter((l) => l);
    const user = lines.find((line) => {
      const [storedEmail, storedPassword] = line.split(",");

      return storedEmail === email && storedPassword === password;
    });

    if (user) {
      res.redirect("/about"); 
    } else {
      res.send("Wrong login! <a href='/login'>Try again</a>");
    }
  });
});

// 404 
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "pages/notFound.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
