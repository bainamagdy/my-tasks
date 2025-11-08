// // src/server.js
// import dotenv from "dotenv";
// import app from "./index.js";
// import { pool } from "./config/db.js";

// dotenv.config();

// const PORT = process.env.PORT || 5000;

// pool
//   .connect()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(`✅ Server running on http://localhost:${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("❌ Failed to connect to database:", err.message);
//     process.exit(1);
//   });
// src/server.js
import dotenv from "dotenv";
import app from "./index.js";
import { pool } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

pool
  .connect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to database:", err.message);
    process.exit(1);
  });
