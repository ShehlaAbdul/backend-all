const { default: mongoose } = require("mongoose");
const pass ="shehla-db";

const connectdb = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://shehla_db:${pass}@cluster.dko6dzp.mongodb.net/?appName=Cluster`,
      console.log('mongodb connected')
    )
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
};

module.exports = connectdb;