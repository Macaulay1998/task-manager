require("dotenv").config(); // step 22 after installing dotenv, you import and configure it then create a.env file
const express = require("express");

const dns = require("dns");
// Import Express framwork (step1)

const mongoose = require("mongoose"); //import mongoose after installation (step9)

const cors = require("cors"); // step20: install and import cors

const app = express(); //spining up/running express  server (step2)
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const port = 3010; // define the port number for the server (step3)

app.use(cors()); // step21 : activate cors
const taskRouter = require("./routes/taskRouter"); // step 16 : import taskRouter from routes folder

app.use(express.json()); // middleware acts as a middleman that converts all our requests to json (step 17)

app.use("/api/task", taskRouter); // (STEP 18) middleware to mount taskRouter at api/task, all task-related route start that converts all our requestto json
// (step 4) go to yourpackage.json and create an object under script
//Connect to MongoDB (step 6)
// install mongoose to connect our  mongoDB to our server (step 7)
// listen to both the server and the database in a function called "start" (step8)

const start = async () => {
  //listen to mongoDB connecetion (step10)
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Database Connected Successfully");
  app.listen(port, () => {
    console.log(`Server is running on PORT: ${port}`);
  }); // listen to the server after  writing npm run dev in the terminal(step5)
};
start();

//(step11): create the model folder inside the server folder
// MODELS ARE USED TO DEFINE THE SHAPE OF YOUR DATA OBJECT THAT WILL ENTER THE DATABASE

// macaulayoluwaseun_db_user
//M2dI8Ustd1F0cguJ
//mongodb+srv://macaulayoluwaseun_db_user:M2dI8Ustd1F0cguJ@cluster0.ediu6dy.mongodb.net/?appName=Cluster0

//CORS: CROSS -ORIGIN RESOURSE SHARES:The security guard at the house
// Your website is in one house and their server is in another house
// CORS Checks
// is this client akkowed to ask for data from this server
// if yes it opens the gate
// if no,it says "No entry"

// Axios: is a delivery kid/ messager
// it helps your javascript code send a request to a server and bring back data
