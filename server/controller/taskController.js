// Step14 : Controller is like a manager that handles the logic for specific parts of your application. it decied what should happen when a reguest comes in and coordinate between the regeut and response.

const Task = require("../model/task");
const validateID = require("../utils/validatelD");

// ===========CONTROLLER TO CREATE/POST A NEW TASK =======
const createTask = async (req, res) => {
  const { title, description, tag } = req.body; //destructure the request fields from the reguest body
  if (!title) {
    return res.status(400).json({ message: "please provide a title" });
  }
  if (!description) {
    return res.status(400).json({ message: "please provide a description" });
  }
  if (!tag) {
    return res.status(400).json({ message: "please provide a tag" });
  }
  const task = await Task.create(req.body);
  res.status(201).json({ message: "Task created Sucessfully" });
};

//======== CONTROLLER TO GET ALL TASK =========
const getAllTask = async (req, res) => {
  const tasks = await Task.find({});
  res.status(200).json({ tasks });
};
// ======= EDIT TASK CONTROLLER=======
const editTask = async (req, res) => {
  const { id } = req.params;
  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }
  const task = await Task.findOneAndUpdate({ _id: id }, { ...req.body }); //Update the task with the newly provided data
  res.status(200).json({ message: "Task Update Sucessfully" });
};

// ============= DELETE A TASK BY ID CONTROLLER==========
const deleteTask = async (req, res) => {
  const { id } = req.params;
  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }
  const task = await Task.findOneAndDelete({ _id: id });
  res.status(200).json({ message: "Task Deleted" });
};

// ==========CONTROLLER TO GET EACH TASK==============

const eachTask = async (req, res) => {
  const { id } = req.params;
  if (!validateID(id)) {
    return res.status(400).json({ message: `ID: ${id} is not valid` });
  }
  const task = await Task.findOne({ _id: id });
  res.status(200).json({ task });
};
//STEP19: BECAUSE EDIT & DELETE WORK WITH ID WE HAVE TO MAKE SURE THAT THE ID TASKS WE WANT TO DELETE OR EDIT IS A VALID ID
// WE HAVE TO DO FUNCTION TO MAKE SURE THE IDS ARE VALID IN A FOLDER CALLED UTILITIES
module.exports = { createTask, getAllTask, editTask, deleteTask, eachTask };
// STEP15: CREATE ROUTES FOLDER IN SERVER FOLDER
// every package you deload is an object
// to allow the api not creat an error async and await
