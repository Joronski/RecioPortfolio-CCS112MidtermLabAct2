import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const SubmissionSuccess = ({ formData, onReset }) => {
  return (
    <div className="page-container">
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="custom-card success-card">
              <Card.Body className="p-5 text-center">
                <div className="success-icon mb-4">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="80" 
                    height="80" 
                    fill="currentColor" 
                    className="bi bi-check-circle-fill text-success" 
                    viewBox="0 0 16 16"
                  >
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                  </svg>
                </div>
                
                <h1 className="display-4 mb-4 gradient-text">
                  Thank You, {formData.name}!
                </h1>
                
                <p className="lead mb-4">
                  Your message has been sent successfully!
                </p>
                
                <hr className="custom-hr mb-4" />
                
                <div className="submitted-data text-start">
                  <h4 className="mb-3 text-success">Submitted Information:</h4>
                  
                  <div className="data-item mb-3">
                    <strong className="text-success">Name:</strong>
                    <p className="mb-0 ms-2 d-inline">{formData.name}</p>
                  </div>
                  
                  <div className="data-item mb-3">
                    <strong className="text-success">Email:</strong>
                    <p className="mb-0 ms-2 d-inline">{formData.email}</p>
                  </div>
                  
                  <div className="data-item mb-4">
                    <strong className="text-success">Message:</strong>
                    <p className="mb-0 ms-2">{formData.message}</p>
                  </div>
                </div>
                
                <hr className="custom-hr mb-4" />
                
                <p className="text-muted mb-4">
                  I will get back to you as soon as possible!
                </p>
                
                <div className="d-flex justify-content-center gap-3">
                  <Button 
                    variant="outline-success" 
                    size="lg"
                    onClick={onReset}
                    className="custom-button"
                  >
                    Send Another Message
                  </Button>
                  <Button 
                    variant="success" 
                    size="lg"
                    as={Link}
                    to="/"
                    className="custom-button"
                  >
                    Go to Home
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SubmissionSuccess;
