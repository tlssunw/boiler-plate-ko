const express = require("express");
const app = express();
const port = 3000;

const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://sunw1044:bM1IrjJdbVDGfmtS@boilerplate.gbn992f.mongodb.net/",
    {
      userNewUrlParser: true,
      userUnifedTopology: true,
      useCreateIndex: true,
      useFindAndModify: false,
    }
  )
  .then(() => console.log("MongoDB Connected...."))
  .catch((err) => console.log(err));

app.get("/", (req, res) => res.send("Hello World! 안녕~"));

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
