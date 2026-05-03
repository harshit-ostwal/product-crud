require("dotenv").config();

const app = require("./app.js");
const connectDb = require("./config/database.js");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  connectDb();
  console.log("Server is running on PORT:-", PORT);
});
