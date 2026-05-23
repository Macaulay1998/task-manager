// in backend development, a model is like a blueprint for the data in your application. it defines the structure of your data and how it interacts with the database 
// STEP12
const mongoose = require("mongoose");//import mongoose

const schema = mongoose.Schema; //access the Schemakey in mongoose

// Define the structure for task input based onthe UI
const taskSchema = new schema({
    title: String, //Title of the task
    description: String, //Description of the task
    tag: String, //tag associated with the task "urgent or important"
});

module.exports = mongoose.model("task", taskSchema); //Export the model to be used for request operatiion in the controller.

//Step 13: Create a new folder inside server and call it controller