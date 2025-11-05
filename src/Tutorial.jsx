import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Tutorial = () => {
  return (
    <Container>
      <h1 className="text-center mb-4">React Tutorials videos </h1>

      <Row>
        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/SqcY0GlETPk"
            title="React Tutorial #1"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <p className="text-center">React Basics for Beginners</p>
        </Col>

        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/bMknfKXIFA8"
            title="React Tutorial #2"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <p className="text-center">React Full Course</p>
        </Col>

        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/Tn6-PIqc4UM"
            title="React Tutorial #3"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <p className="text-center">React Hooks Tutorial</p>
        </Col>
        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/SqcY0GlETPk"
            title="React Tutorial #1"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <p className="text-center">React Basics for Beginners</p>
        </Col>

        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/bMknfKXIFA8"
            title="React Tutorial #2"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          <p className="text-center">React Full Course</p>
        </Col>

        <Col md={4}>
          <iframe
            width="100%"
            height="230"
            src="https://www.youtube.com/embed/hn80mWvP-9g?si=0q5fPQhMwXF0fyob"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
          <p className="text-center">React intro</p>
        </Col>
      </Row>
    </Container>
  );
};

export default Tutorial;
