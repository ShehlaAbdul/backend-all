const { default: mongoose } = require("mongoose");

const pass = "shahla-girlsnode";

const connectdb = async () => {
  try {
    await mongoose.connect(
        `mongodb+srv://shahla_girlsnode:${pass}@cluster.2lgksu0.mongodb.net/?appName=Cluster`);
      console.log('mongodb connected');
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
};
module.exports = connectdb;
