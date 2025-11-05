import React from "react";
import { Container } from "react-bootstrap";
const Footer = () => {
  return (
    <>
      <footer
        style={{ marginTop: "70vh", height: "141px" }}
        className="container-fluid bg-dark text-light"
      >
        <h6 style={{ marginLeft: "596px" }}>
          <i className="fa-solid fa-copyright"></i>Copyright 2025 Meta
          Platforms, Inc.
        </h6>
        <div className="conatiner d-flex justify-content-center gap-5 mt-5">
          <i className="fa-brands fa-github"></i>
          <i className="fa-brands fa-react"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-x-twitter"></i>
        </div>
      </footer>
    </>
  );
};

export default Footer;
