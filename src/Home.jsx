import React from "react";
import { Container } from "react-bootstrap";

const Home = () => {
  return (
    <div className="container">
      <h4>What Is React?</h4>
      <p>
        React is a declarative, efficient, and flexible JavaScript library for
        building user interfaces. It lets you compose complex UIs from small and
        isolated pieces of code called “components”.
      </p>
      <h4>React Environment Setup</h4>
      <p>
        Before you can start building React applications, you need to set up
        your development environment. Let’s go step-by-step 👇
      </p>
      <h6>React Environment Setup</h6>
      <p>Using Vite build tool</p>
      <p>
        <strong>Step 1:</strong> Navigate to the folder where you want to create
        the project and open it in terminal
      </p>
      <p>
        <strong>Step 2:</strong> In the terminal of the application directory
        type the following command.
      </p>
      <div
        style={{
          height: "50px",
          width: "456px",
          backgroundColor: "black",
          color: "white",
          borderRadius: "10px",
        }}
      >
        <strong style={{ marginLeft: "120px" }}>npm create vite@latest </strong>
      </div>
      <div>
        <img style={{    marginTop:"25px",
    height:"148px"
,    width: "538px"}}
          src="https://media.geeksforgeeks.org/wp-content/uploads/20231231120359/first-step-vite.png"
          alt=""
        />
      </div>
      <h6>
        <strong>Step 3:</strong> Select the React Framework and then variant as
        JavaScript from options.
      </h6>
      <div><img style={{    marginTop:"25px",
    height:"148px"
,    width: "538px"}}
        src="https://media.geeksforgeeks.org/wp-content/uploads/20231231120659/select-framwork.png"
        alt=""
      /></div>
      <img  style={{    marginTop:"25px",
    height:"148px"
,    width: "538px"}}
        src="https://media.geeksforgeeks.org/wp-content/uploads/20231231120828/select-javascript-variant.png"
        alt=""
      />
      <h6>
        <strong>Step 4: </strong>Navigate to the newly created folder using the
        command.
      </h6>
       <div
        style={{
          height: "50px",
          width: "456px",
          backgroundColor: "black",
          color: "white",
          borderRadius: "10px",
        }}
      >
        <strong style={{ marginLeft: "120px" }}>cd Application_name</strong>
      </div>
      <h6><strong>Step 6:</strong> To run the application use the following command in terminal.</h6>
      <div>
        <img 
        style={{    marginTop:"25px",
    height:"148px"
,    width: "538px"}}
        src="https://media.geeksforgeeks.org/wp-content/uploads/20231231123549/vitereact-page.png" alt="" />
      </div>
    </div>
  );
};

export default Home;
