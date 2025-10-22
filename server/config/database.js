import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: "../../.env" });

async function connect() {
  await mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log("DB CONNECTED");
    })
    .catch((error) => {
      console.error("DB CONNECTION ERROR", error);
    });
}

export default { connect };
