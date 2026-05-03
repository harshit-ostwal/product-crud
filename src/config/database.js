let mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database Connected Successfully!");
  } catch (error) {
    console.log("An Error Occured While Connecting To Database", error);
  }
};

module.exports = connectDb;
