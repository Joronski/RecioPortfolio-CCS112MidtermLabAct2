import React from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

const Home = () => {
  return (
    <div className="page-container">
      <Container>
        <Row className="justify-content-center align-items-center min-vh-75">
          <Col md={10} lg={8}>
            <Card className="custom-card glow-effect">
              <Card.Body className="text-center p-5">
                {/* Profile Picture */}
                <div className="profile-image-container mb-4">
                  <Image 
                    src="/SITeS 3rd Year Representative [DP 2].jpg" 
                    roundedCircle 
                    className="profile-image"
                    alt="Joaquin Aaron Recio"
                  />
                </div>
                
                <h1 className="display-3 mb-4 gradient-text">
                  Welcome to My Profile!
                </h1>
                <h2 className="mb-3 text-success">Joaquin Aaron "Joron" Recio</h2>
                <p className="lead mb-4">
                  Hello! I'm a passionate developer dedicated to building modern, 
                  user-friendly web applications. With a strong foundation in 
                  front-end technologies and a keen eye for design, I strive to 
                  create digital experiences that make a difference.
                </p>
                <hr className="my-4 custom-hr" />
                <h3 className="mb-3 text-success">My Career Goal</h3>
                <p className="mb-0">
                  To become a full-stack developer who creates innovative solutions 
                  that help businesses grow and improve people's lives through 
                  technology. I'm committed to continuous learning and staying 
                  up-to-date with the latest web development trends.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
