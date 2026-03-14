const Employee= require('../model/employee_model');

const employeeregistration=async(req,res)=>{
    try{
        const {employeename,employeeemail,phoneno}=req.body
        if(!employeename||!employeeemail||!phoneno)
           return  res.status(400).json({message:"All fields require"})
            const newEmployee= new Employee({employeename,employeeemail,phoneno})
            const savedemployee= await newEmployee.save();
            return res.status(200).json({message:"Data saved",data: savedemployee})
    }catch(error){
        console.error('❌ Error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
  }
};
const employeedata=async(req,res) =>{
    try{  
     
        const employee= await Employee.find();
      
        res.status(200).json({message:"Data fetched",data: employee});
      } catch(error){
        console.error('Error:',error);
        res.status(500).json({message:'Server error',error:error.message});
      }
}
const deletedata=async(req,res)=>{
  try{
    const {id} =req.params;
    const employee =await Employee.findByIdAndDelete(id);
    
    res.status(200).json({message:"Data deleted",data:employee});
  } catch(error){
    console.error('Error:',error);
    res.status(500).json({message:'Server error',error:error.message});
  }
}
const fetchByid=async(req,res)=>{

   try
  {
    const {id} =req.params;
  
    const employee= await Employee.findById(id);
  
    res.status(200).json({message:"Data Fetched",data: employee});
  } catch(error){
    console.error('Error:',error);
    res.status(500).json({message:'Server error',error:error.message});
  }
  
 };

const updatedata=async(req,res)=>{
  try{
    const {id} =req.params;
    console.log(id);
    const {employeename,employeeemail,phoneno}=req.body;
    const employee =await Employee.findByIdAndUpdate(id,{employeename,employeeemail,phoneno});
    
    res.status(200).json({message:"Data updated",data:employee});
  } catch(error){
    console.error('Error:',error);
    res.status(500).json({message:'Server error',error:error.message});
  }
}





module.exports={employeeregistration,employeedata,deletedata,updatedata,fetchByid};

