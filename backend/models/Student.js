const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: Boolean
});

module.exports = mongoose.model("Student", studentSchema);