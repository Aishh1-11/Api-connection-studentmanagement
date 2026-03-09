import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Top_navbar from './components/Top_navbar'
import Home from './components/Home'
import Student_form from './components/Student_form'
import Student_data from './components/student_data'
import Footer from './components/Footer'


function App() {

  const[studId,setStudId] = useState();


  return (
    <div>
      <Top_navbar></Top_navbar>
      <Home></Home>
      <Student_form studId={studId}></Student_form>
      {/* studId is used to load selected student data into the form for editing*/}

      <Student_data setStudId={setStudId}></Student_data>

      {/* setStudId used to submit details where the edit button is displayed and u 
    
    setStudID is passed so that when the Edit button is clicked
       in Student_data, it sends that student's id to App,
       which then sends it to Student_form*/}
      <Footer></Footer>
    </div>
  );
}

export default App
