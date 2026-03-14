const mongoose =require("mongoose");

const employeeSchema = new mongoose.Schema({
   employeename:{
            type:String,
            required:true,
        },
        employeeemail:{
            type:String,
            required:true,
        },
        phoneno:{
            type:String,
            required:true,
        }
        })
        const employee = mongoose.model("employee",employeeSchema);
module.exports = employee;