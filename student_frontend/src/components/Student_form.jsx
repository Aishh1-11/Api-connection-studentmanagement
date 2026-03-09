import React, { useEffect, useState } from 'react'
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { add_new_studentApi,update_studentApi } from '../services/API';
import { get_one_studentApi } from '../services/API';

function Student_form({studId}) {

  const [student, setStudent] = useState({
    Name: "",
    Email: "",
    Place: "",
    Course: "",
    Mobile: "",
  });


    


  async function save_student() {

    if (studId){
      let result = await update_studentApi(studId,student)
    }
    else{
      let result = await add_new_studentApi(student);
    }

 

   
    
  }

  async function fetch_student_data(studId){

    let result = await get_one_studentApi(studId)
    console.log(result.data)

    if(result.status>199 && result.status<300){
      setStudent(result.data)
    }
  }

  useEffect(() =>{
    fetch_student_data(studId);
  }, [studId]);




  return (
    <div
      id="add"
      style={{
        padding: "40px",
        backgroundColor: "#111",
        color: "white",
        minHeightheight: "80vh",
      }}
    >
      <h1 className="ms-4 text-white">
        {studId ? "Update Student Details" : "Add Student Details"}
      </h1>
      <div
        className="container-fluid  h-100 rounded p-5"
        style={{
          background: "rgba(255,255,255,0.1)",
        }}
      >
        <Form className=" col-lg-6  mx-auto" onSubmit={save_student}>
          <Form.Group className="mb-3" controlId="Name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              className="bg-secondary border-dark text-white"
              type="text"
              placeholder="Name"
              onChange={(e) => setStudent({ ...student, Name: e.target.value })}
              value={student.Name}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="Place">
            <Form.Label>Place</Form.Label>
            <Form.Control
              className="bg-secondary border-dark text-white"
              type="text"
              placeholder="Place"
              onChange={(e) =>
                setStudent({ ...student, Place: e.target.value })
              }
              value={student.Place}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="Course">
            <Form.Label>Course</Form.Label>
            <Form.Control
              className="bg-secondary border-dark text-white"
              type="text"
              placeholder="Enter Course"
              onChange={(e) =>
                setStudent({ ...student, Course: e.target.value })
              }
              value={student.Course}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="Mobile">
            <Form.Label>Mobile Number</Form.Label>
            <Form.Control
              className="bg-secondary border-dark text-white"
              type="Number"
              placeholder="Enter Number"
              onChange={(e) =>
                setStudent({ ...student, Mobile: e.target.value })
              }
              value={student.Mobile}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="Email">
            <Form.Label>Email Id</Form.Label>
            <Form.Control
              className="bg-secondary border-dark text-white"
              type="email"
              placeholder="Enter email"
              onChange={(e) =>
                setStudent({ ...student, Email: e.target.value })
              }
              value={student.Email}
            />
          </Form.Group>

          <Button className="btn btn-light" variant="primary" type="submit">
            {studId ? "Update" : "Save"}
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default Student_form
