import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Skills = () => {
  const skills = [
    { name: 'JavaScript', level: 90, description: 'Modern ES6+ features, DOM manipulation, and asynchronous programming' },
    { name: 'React', level: 85, description: 'Component-based architecture, hooks, state management, and React Router' },
    { name: 'CSS', level: 80, description: 'Flexbox, Grid, animations, and responsive design' },
    { name: 'HTML5', level: 95, description: 'Semantic HTML, accessibility, and SEO best practices' },
    { name: 'Bootstrap', level: 88, description: 'Responsive grid system, components, and customization' },
  ];

  return (
    <div className="page-container">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="custom-card">
              <Card.Body className="p-5">
                <h1 className="display-4 mb-4 gradient-text">My Skills</h1>
                <hr className="custom-hr mb-4" />
                
                <h3 className="mb-4 text-success">Technical Skills</h3>
                
                <div className="skills-container">
                  {skills.map((skill, index) => (
                    <div key={index} className="skill-item mb-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="mb-0 skill-name">{skill.name}</h5>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <div className="progress custom-progress">
                        <div 
                          className="progress-bar progress-bar-striped progress-bar-animated gradient-bg" 
                          role="progressbar" 
                          style={{ width: `${skill.level}%` }}
                          aria-valuenow={skill.level} 
                          aria-valuemin="0" 
                          aria-valuemax="100"
                        ></div>
                      </div>
                      <p className="mt-2 small">{skill.description}</p>
                    </div>
                  ))}
                </div>

                <hr className="custom-hr my-4" />

                <h3 className="mb-3 text-success">Skills Summary</h3>
                <ul className="custom-list">
                  <li><strong>JavaScript</strong> - Building interactive web applications</li>
                  <li><strong>React</strong> - Creating component-based UIs</li>
                  <li><strong>CSS</strong> - Styling and responsive design</li>
                  <li><strong>HTML5</strong> - Semantic markup and structure</li>
                  <li><strong>Bootstrap</strong> - Rapid UI development</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Skills;
