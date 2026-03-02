const { default: mongoose } = require("mongoose");


const connectdb = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://shehla_db:shehla-db@cluster.dko6dzp.mongodb.net/?appName=Cluster;`,
    );
      console.log('mongodb connected');
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
};
module.exports = connectdb;