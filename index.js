const express = require("express");
const connectDB = require("./connection");
const { todoRoutes } = require("./routes/todo.route");

const port = 5000;

const app = express();

app.use(express.json());

app.use("/",todoRoutes)

//connect to database
connectDB().then(() => {
  app.listen(port, () => console.log(`app listening on port ${port}`));
});
