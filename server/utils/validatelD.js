// utils is the short for utilities which refers to a collection of helper functions or modules designed to perform common   tasks on multiple functions
//these tasks often includes things like data validation, formatting or other repetitive operations that are used acress different parts of the application

const mongoose = require("mongoose");

// Utility function to validate MongoDB ObjectIDs
const validateID = (id) => {
  const isValid = mongoose.Types.ObjectId.isValid(id); // check if the ID is a valid MongoDB ObjectId
  return isValid;
};
module.exports = validateID;
