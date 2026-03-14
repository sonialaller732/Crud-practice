const express = require('express');
const router = express.Router();
const { employeeregistration,employeedata,deletedata,fetchByid,updatedata } = require('../controller/employer_controller');

router.post('/employee_registration',employeeregistration);
router.get('/getemployee',employeedata);
router.delete('/deleteemployee/:id',deletedata);
router.put('/updateeemployee/:id',updatedata);
router.get('/fetchdata/:id',fetchByid);

module.exports = router;