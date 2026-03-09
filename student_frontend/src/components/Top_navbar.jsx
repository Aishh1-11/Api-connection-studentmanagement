import React from 'react'
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function Top_navbar() {
  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Student Portal</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#add">Add student</Nav.Link>
            <Nav.Link href="#view">View Student</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
     
    </div>
  );
}

export default Top_navbar
