import React from "react";
import { Container } from "react-bootstrap";
const About = () => {
  return (
    <div className="container">
      <h2 style={{textAlign:"center"}}>
        {" "}
        <strong >what is react?</strong>
      </h2>
      <hr />
      <p>
        ReactJS is a component-based JavaScript library used to build dynamic
        and interactive user interfaces. It simplifies the creation of
        single-page applications (SPAs) with a focus on performance and
        maintainability.
      </p>
      <img
        style={{ height: "200px", marginLeft: "380px" }}
        src="https://media.geeksforgeeks.org/wp-content/uploads/20250806101641892637/react_js_introduction.webp"
        alt=""
      />
      <h2 style={{textAlign:"center" ,marginTop:"30px"}}>How does React work?</h2>
      <img
        style={{ marginTop: "36px", height: "300px", marginLeft: "350px" }}
        src="https://media.geeksforgeeks.org/wp-content/uploads/20250128163105949839/Browser-DOM-Virtual-DOM.webp"
        alt=""
      />
      <h4 style={{marginTop:"30px"}}>1. Actual DOM and Virtual DOM</h4>
      <li typeof="disc">Initially, there is an Actual DOM(Real DOM) containing a div with two child elements: h1 and h2.
.</li>
      <li>React maintains a previous Virtual DOM to track the UI state before any updates</li>
      <h4>2. Detecting Changes</h4>
      <li>When a change occurs (e.g., adding a new h3 element), React generates a New Virtual DOM.</li>
      <li>React compares the previous Virtual DOM with the New Virtual DOM using a process called reconciliation.</li>
      <h4>3. Efficient DOM Update</h4>
      <li>React identifies the differences (in this case, the new h3 element).</li>
      <li>Instead of updating the entire DOM, React updates only the changed part in the New Actual DOM, making the update process more efficient.</li>
    </div>
  );
};

export default About;
