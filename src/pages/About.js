import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <div className="page-container">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="custom-card">
              <Card.Body className="p-5">
                <h1 className="display-4 mb-4 gradient-text">About Me</h1>
                <hr className="custom-hr mb-4" />
                
                <h3 className="mb-3 text-success">Background & Education</h3>
                <p className="lead">
                  I am a dedicated IT student at Pamantasan ng Cabuyao, pursuing 
                  my passion for software development and web technologies. My 
                  academic journey has provided me with a solid foundation in 
                  programming concepts, database management, and web development.
                </p>
                <p>
                  Throughout my studies, I've engaged in various projects that 
                  have honed my skills in front-end development, particularly 
                  using modern frameworks like React.js.
                </p>

                <h3 className="mb-3 mt-4 text-success">Work Experience</h3>
                <p className="lead">
                  As a student, I've completed several internships and freelance 
                  projects that have given me real-world experience in:
                </p>
                <ul className="custom-list">
                  <li>Building responsive websites using HTML, CSS, and JavaScript</li>
                  <li>Developing single-page applications with React.js</li>
                  <li>Collaborating with teams using version control systems</li>
                  <li>Implementing UI/UX best practices</li>
                </ul>

                <h3 className="mb-3 mt-4 text-success">My Hobbies</h3>
                <p className="lead">
                  When I'm not coding, I enjoy:
                </p>
                <ul className="custom-list">
                  <li>Playing video games and exploring new technologies</li>
                  <li>Reading tech blogs, watching tech reels and staying updated with industry trends</li>
                  <li>Playing Sports like Basketball</li>
                  <li>Watching Netflix shows and movies</li>
                </ul>

                <p className="mt-4">
                  I'm always eager to learn new technologies and take on challenging 
                  projects that push my skills to the next level.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
