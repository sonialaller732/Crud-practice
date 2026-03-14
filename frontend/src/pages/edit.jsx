import React,{useState,useEffect} from "react";
import axios from "axios";
import { Container, Row, Col, Button, Form,Card } from "react-bootstrap";
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";
import { useParams, useNavigate } from "react-router-dom";

const Edit=()=>{
    const{id}=useParams();
    const  navigate=useNavigate();
    const[formData,setformData]=useState({
      employeename:"",
     employeeemail:"",
      phoneno:"",  
    })
     const[message,setMessage]=useState('')
     useEffect(() => {
    const getemployee = async () => {
      
      try {
        const res = await axios.get(
          `http://localhost:8080/api/user/fetchdata/${id}`
        );
        console.log(res);
        setformData(res.data.data);
      } catch (err) {
        console.log("Fetch Error:", err);
      }
    };
       getemployee();
  }, [id]);
const handlechange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleupdate=async(e)=>{
    e.preventDefault();
    try{
 const res = await axios.put(
          `http://localhost:8080/api/user/updateeemployee/${id}`,formData)
          alert("Data update successfully");
          navigate("/showdata")
    
  }catch(err){
    console.log("Error:",err.message);

    }
  }
return(
        <Container>
            <Row>
                <Col md={8}>
                <Card>
                    <Form className="center"  onSubmit={handleupdate}>
                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold"> Employee Name</Form.Label>
                        <Form.Control
                            type="text"  name="employeename"  
                            placeholder="Enter your Name here" onChange={handlechange} value={formData.employeename}
                            style={{ borderRadius: "10px", padding: "10px" }}
                            />
                    </Form.Group><br></br>

                    <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Email</Form.Label>
                        <Form.Control
                            type="text"  name="employeeemail" 
                            placeholder="Enter your Email here"  onChange={handlechange} value={formData.employeeemail}
                            style={{ borderRadius: "10px", padding: "10px" }}
                        />
                    </Form.Group><br></br>
                     <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">phone no</Form.Label>
                        <Form.Control
                            type="number"  name="mobileno"    onChange={handlechange} value={formData.phoneno}
                            placeholder="Enter your Phone no here"
                            style={{ borderRadius: "10px", padding: "10px" }}
                        />
                    </Form.Group>
                       <Button variant="primary" type="update">
                            Update
                                  </Button>
                                  
                                  </Form>
                               
                                




                    
                                 
                                  
                </Card>
                
                </Col>
                
            </Row>
        </Container>
    )
}
export default Edit;