require("dotenv").config();
const app = require("./src/app");
const ConnectDb = require("./src/database/db");

const PORT = process.env.PORT || 3000;

ConnectDb();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});