import React, { useEffect, useState } from 'react'
import Table from "react-bootstrap/Table";
import { get_all_studentsApi, delete_studentApi } from '../services/API';

function student_data({setStudId}) {


  function get_student_data(id){
    console.log(id)
    setStudId(id)
  }



  const[students, setStudents] = useState();


  

  async function display_students() {

    let result = await get_all_studentsApi()
    // console.log(result.data)
    if (result.status >199 && result.status<300) {
       setStudents(result.data)
    }

  }

  useEffect(() =>{
    display_students()
  })


  async function delete_student(id){

    let result = await delete_studentApi(id)
    if (result>199 && result<300 ) {
      display_students()
    }
  }





  return (
    <div
      id="view"
      className=" text-white px-5  "
      style={{ minHeight: "50vh", backgroundColor: "#111" }}
    >
      <h1 className="mx-4">Students</h1>
      <div
        className="container-fluid  h-100 rounded p-5"
        style={{
          background: "rgba(255,255,255,0.1)",
        }}
      >
        <Table striped bordered hover variant="dark">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Place</th>
              <th>Course</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Options</th>
            </tr>
          </thead>
          <tbody>
            {students &&
              students.map((i) => (
                <tr>
                  <td>{i.id}</td>
                  <td>{i.Name}</td>
                  <td>{i.Place}</td>
                  <td>{i.Course}</td>
                  <td>{i.Mobile}</td>
                  <td>{i.Email}</td>
                  <td>
                    <a href='#add' className="btn btn-outline-light" onClick={()=>get_student_data(i.id)}>
                      edit
                    </a>
                    <a href="" className="btn btn-outline-light" onClick={()=>delete_student(i.id)}>
                      delete
                    </a>
                  </td>
                </tr>
              ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

export default student_data
