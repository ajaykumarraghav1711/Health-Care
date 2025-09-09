import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Tab, Nav } from 'react-bootstrap';
import PatientManagement from '../components/PatientManagement';
import DoctorManagement from '../components/DoctorManagement';
import MappingManagement from '../components/MappingManagement';

const DashboardPage = () => {
  return (
    <Container fluid className="px-4">
      <Row className="py-4">
        <Col>
          <h2 className="text-primary">
            <i className="fas fa-tachometer-alt me-2"></i> Dashboard
          </h2>
          <p className="text-muted">Manage your healthcare system</p>
        </Col>
      </Row>
      
      <Tab.Container defaultActiveKey="patients">
        <Row>
          <Col lg={3}>
            <Card>
              <Card.Body className="p-0">
                <Nav variant="pills" className="flex-column">
                  <Nav.Item>
                    <Nav.Link eventKey="patients">
                      <i className="fas fa-user-injured me-2"></i> Patients
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="doctors">
                      <i className="fas fa-user-md me-2"></i> Doctors
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="mappings">
                      <i className="fas fa-handshake me-2"></i> Patient-Doctor Mappings
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Body>
            </Card>
          </Col>
          
          <Col lg={9}>
            <Tab.Content>
              <Tab.Pane eventKey="patients">
                <PatientManagement />
              </Tab.Pane>
              <Tab.Pane eventKey="doctors">
                <DoctorManagement />
              </Tab.Pane>
              <Tab.Pane eventKey="mappings">
                <MappingManagement />
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

export default DashboardPage;