import React from 'react'
import Homeimg from '../assets/Home.jpg'

function Home() {
  return (
    <div
      id="home"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${Homeimg})`,
        height: "100vh",
        backgroundSize: "cover",
        margin: "0",
        backgroundPosition: "center",
      }}

    >
    

        <div className='text-white ms-5 p-5 col-lg-6'>
            <h1 style={{textShadow:"0.75px 2px 1.75px black"}}>Student Management</h1>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ipsum debitis ipsam et voluptate odio ab ex dolor architecto hic cumque, sed labore totam, magni harum? Tempora a temporibus sunt similique.</p>
            
            <a href='#add' className="btn btn-dark me-4">Add Student</a>
            <a className="btn btn-dark " >View Student</a>
        </div>



    </div>
  );
}

export default Home
