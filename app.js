const errorMiddleware = require("./middlewares/error.middleware");

const express = requires("express");
const userRoute = requires("./routes/users.routes.js");
requires("dotenv");

const app = express();
app.use(express.json());

app.use("/users", userRoute);
app.use(errorMiddleware);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("The Server is running on port", PORT);
});
