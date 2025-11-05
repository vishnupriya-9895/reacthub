import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';
const Header=()=> {

  return (
    <>
         <Navbar expand="lg" className="bg-dark " >
      <Container>
        
        <Navbar.Brand href="" className='text-light fw-bold fs-1 d-flex gap-5'> <img style={{width:"57px"}}  src="https://www.agnosticdev.com/sites/default/files/2016-01/react.png" alt="" />ReactHub</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="mx-auto d-flex justify-content-center gap-5"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Link style={{textDecoration:"none" }} to={"/"} className='text-light'>Home</Link>
            <Link style={{textDecoration:"none"}} to={"About"} className='text-light'>About</Link>
             <Link style={{textDecoration:"none"}} to={"Tutorial"} className='text-light'>Tutorial</Link>
             <Link style={{textDecoration:"none"}} to={"History"} className='text-light'>History</Link>
           
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex ">
            <Form.Control
        
              type="search"
              placeholder="Search"
              className="me-2 "
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header