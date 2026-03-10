import { Button, Container, Row, Col, Card, ListGroup } from 'react-bootstrap'

function Home() {
  return (
    <div>
      <div className="p-5 mb-4 bg-light rounded-3 border">
        <Container fluid className="py-5">
          <h1 className="display-4 fw-bold text-primarys">Welcome to Student Services Portal</h1>
          <p className="col-md-8 fs-4">
            Your one-stop destination for all university services and information.
            We are here to help you succeed in your academic journey.
          </p>
          <Button variant="primary" size="lg">Get Started</Button>
        </Container>
      </div>

     
      <Row className="align-items-md-stretch">
        <Col md={4} className="mb-4">
          <Card className="h-100 text-white bg-primary">
            <Card.Body>
              <Card.Title>Quick Access</Card.Title>
              <Card.Text>
                Access your grades, schedule, and important documents all in one place.
                No need to visit multiple offices anymore.
              </Card.Text>
              <Button variant="outline-light">Learn more</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 bg-light border">
            <Card.Body>
              <Card.Title>24/7 Support</Card.Title>
              <Card.Text>
                Our online support team is available around the clock to assist you
                with any technical issues or questions.
              </Card.Text>
              <Button variant="outline-secondary">Contact Support</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 text-white bg-dark">
            <Card.Body>
              <Card.Title>Latest News</Card.Title>
              <Card.Text>
                Stay updated with the latest announcements, events, and important
                dates for the current semester.
              </Card.Text>
              <Button variant="outline-light">Read News</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

     
      <div className="mt-5">
        <h2 className="mb-4">Recent Announcements</h2>
        <ListGroup>
          <ListGroup.Item action>
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">Enrollment for Summer 2026 is Now Open</h5>
              <small className="text-muted">3 days ago</small>
            </div>
            <p className="mb-1">Students can now enroll for summer classes through the online portal.</p>
          </ListGroup.Item>
          <ListGroup.Item action>
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">System Maintenance Schedule</h5>
              <small className="text-muted">1 week ago</small>
            </div>
            <p className="mb-1">The portal will be under maintenance this weekend from 12AM to 6AM.</p>
          </ListGroup.Item>
          <ListGroup.Item action>
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">New Scholarship Programs Available</h5>
              <small className="text-muted">2 weeks ago</small>
            </div>
            <p className="mb-1">Check out the new scholarship opportunities for deserving students.</p>
          </ListGroup.Item>
        </ListGroup>
      </div>
    </div>
  )
}

export default Home