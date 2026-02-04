const Student = require("../models/Student");

//CREATE
exports.createStudent = async (req,res) => {
  try{
    const student = await Student.create(req.body);
    res.status(201).json(student);
  }catch(error){
    res.status(500).json({ message: error.message });
  }
}

//READ
exports.getStudents = async (req,res) => {
  try{
    const students = await Student.find();
    res.json(students);
  }catch(error){
    res.status(500).json({ message: error.message });
  }
}

//UPDATE
exports.updateStudent = async (req,res) => {
  try{
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(student);
  }catch(error){
    res.status(500).json({ message: error.message });
  }
}

//DELETE
exports.deleteStudent = async (req,res) =>  {
  try{
    const student = await Student.findByIdAndDelete(req.params.id);
    req.json({message: "Deleted" });
  }catch(error){
    res.status(500).json({ message: error.message })
  }
}