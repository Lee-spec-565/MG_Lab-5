import { Card, Row, Col, Badge } from 'react-bootstrap'

function About() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-info mb-3">About Us</h1>
        <p className="lead text-secondary">Discover the University of Information School of Information Technology</p>
      </div>

      <Row className="g-4 mb-5">
        <Col lg={6}>
          <div className="p-4 bg-secondary bg-opacity-25 rounded-4 h-100">
            <h3 className="text-warning mb-3">University of Information</h3>
            <p className="text-light">
              A premier institution committed to academic excellence and innovation. 
              We provide state of the art facilities and experienced faculty to shape 
              future leaders.
            </p>
            <div className="d-flex gap-4 mt-4">
              <div className="text-center">
                <h4 className="text-info fw-bold">1948</h4>
                <small className="text-secondary">Established</small>
              </div>
              <div className="text-center">
                <h4 className="text-info fw-bold">15K+</h4>
                <small className="text-secondary">Students</small>
              </div>
              <div className="text-center">
                <h4 className="text-info fw-bold">50+</h4>
                <small className="text-secondary">Programs</small>
              </div>
            </div>
          </div>
        </Col>
        <Col lg={6}>
          <div className="p-4 bg-secondary bg-opacity-25 rounded-4 h-100">
            <h3 className="text-warning mb-3">School of IT</h3>
            <p className="text-light">
              Dedicated to producing competent IT professionals through cutting-edge 
              curriculum and hands-on training. We prepare students for the rapidly 
              evolving tech industry.
            </p>
            <div className="mt-4">
              <Badge bg="info" className="me-2">Programming</Badge>
              <Badge bg="success" className="me-2">Networking</Badge>
              <Badge bg="warning" text="dark" className="me-2">Database</Badge>
              <Badge bg="danger">Cybersecurity</Badge>
            </div>
          </div>
        </Col>
      </Row>

      <h3 className="text-center mb-4 text-info">Our Team</h3>
      <Row className="g-4">
        {[
          { name: 'Dr. Kobe Bryant', role: 'Department Head', color: 'primary' },
          { name: 'Prof. Steph Curry', role: 'Student Services', color: 'success' },
          { name: 'Prof. Kevin Durant', role: 'Technical Lead', color: 'warning' }
        ].map((person, idx) => (
          <Col md={4} key={idx}>
            <Card className="bg-dark border-secondary text-center h-100">
              <Card.Body>
                <div 
                  className={`rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center bg-${person.color} bg-opacity-25`}
                  style={{width: '100px', height: '100px', fontSize: '2rem'}}
                >
                  👤
                </div>
                <Card.Title className="text-light">{person.name}</Card.Title>
                <Card.Text className="text-secondary">{person.role}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default About