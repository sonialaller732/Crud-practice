import React,{useState,useEffect} from 'react';
import axios from "axios";
import { Container, Row, Col, Button, Form,Card } from "react-bootstrap";
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"

const Showdata=()=>{
  const[employee,setemployee]=useState([])
    const fetchdata= async()=>{
        try{
            const employeedata= await axios.get('http://localhost:8080/api/user/getemployee')
            setemployee(employeedata.data.data);
        }catch(error){
                console.log('error message',error.message)
        }
    }
     useEffect(()=>{
            fetchdata();
            },[]);
 const handledelete=async(id)=>{
            try{
            if(!window.confirm("Are you sure?"))
                return;
            const deletedata = await axios.delete(`http://localhost:8080/api/user/deleteemployee/${id}`);
             fetchdata();
        }catch(error){
            console.log('error message',error.message);
        }
    }
    
         

    return(
        <Container>
            <Row>
                <Col>
                <Card>
                    <table>
                        <thead>
                            <tr>
                                <th> Employee Name</th>
                                 <th> Employee Email</th>
                                 <th>Phone  No</th>
                                <th>Action</th>
                             
                            </tr>
                            
                        </thead>
                        <tbody>

                            {employee.map((emp,index)=>(

                          
                           <tr>
                                <td> {emp.employeename}</td>
                                <td> {emp.employeeemail}</td>
                                  <td>{emp.phoneno}</td>
                                 <td><a href={`/edit/${emp._id}`}>Edit</a><Button onClick={()=>handledelete(emp._id)}>Delete</Button></td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
                </Col>
            </Row>
        </Container>
    )
}
export default Showdata;