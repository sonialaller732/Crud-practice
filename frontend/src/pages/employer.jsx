import React,{useState} from "react";
import axios from "axios";
import { Container, Row, Col, Button, Form,Card } from "react-bootstrap";
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";

const Employer=()=>{
     const[message,setMessage]=useState("")
    const [formData,setformData]=useState({
                   employeename:"",
                    employeeemail:"",
                    phoneno:""
    })
      const handleemployee=async(e)=>{
    e.preventDefault();
    console.log(formData);
    try{
    const res= await axios.post("http://localhost:8080/api/user/employee_registration",formData)
    setMessage(res.data.message)
    setformData({employeename:"",
        employeeemail:"",
        phoneno:""
    })
    }catch(error){
        console.log(error.message)
    }
}
const handlechange=(e)=>{
    setformData({
        ...formData,
        [e.target.name]:e.target.value});
    
}
    

return(
        <Container>
            <Row>
                <Col md={8}>
                <Card>
                    <Form className="center"  onSubmit={handleemployee}>
                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Employee Name</Form.Label>
                        <Form.Control
                            type="text"  name="employeename" onChange={handlechange} value={formData.employeename}
                            placeholder="Enter your Name here"
                            style={{ borderRadius: "10px", padding: "10px" }}
                            />
                    </Form.Group><br></br>

                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Employee Email</Form.Label>
                        <Form.Control
                            type="text"  name="employeeemail"  onChange={handlechange} value={formData.employeeemail}
                            placeholder="Enter your Email here"
                            style={{ borderRadius: "10px", padding: "10px" }}
                        />
                    </Form.Group><br></br>
                     <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">phone no</Form.Label>
                        <Form.Control
                            type="number"  name="phoneno" onChange={handlechange} value={formData.phoneno}
                            placeholder="Enter your Mobile no here"
                            style={{ borderRadius: "10px", padding: "10px" }}
                        />
                    </Form.Group>
                       <Button variant="primary" type="submit">
                                    SUBMIT
                                  </Button>
                                  </Form>
                                  <a href="/showdata">ShowData</a><br>
                                  </br>
                                 
                                  
                </Card>
                
                </Col>
                
            </Row>
        </Container>
    )
}

export default Employer;