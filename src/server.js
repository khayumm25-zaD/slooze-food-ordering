require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

if (process.env.MONGO_URI) {
  connectDB();
}


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
