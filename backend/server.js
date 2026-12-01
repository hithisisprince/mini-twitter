import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/database/db.js";

const port = process.env.PORT;

async function startServer(params) {
  try {
    await connectDB();
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    });
  } catch (err) {
    console.log(`Server failed to start: ${err.message}`);
    process.exit(1);
  }
}

startServer();