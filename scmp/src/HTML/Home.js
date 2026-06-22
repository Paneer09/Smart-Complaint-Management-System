import { Container, Row, Col, Button, Card } from "react-bootstrap";
import Navbar from "../HTML/Navbar.js"
import axios from "axios";
import { useEffect, useState } from "react";

function Home() {

  const [stats, setStats] = useState({
  total: 0,
  pending: 0,
  inprogress: 0,
  resolved: 0
});

useEffect(() => {
  fetchStats();
}, []);

const fetchStats = async () => {
  try {
    const response = await axios.get(
      "http://127.0.0.1:5000/dashboard-stats"
    );

    setStats(response.data);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <>
      {/* Hero Section */}

      <Navbar></Navbar>

      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center min-vh-75">
            <Col lg={6}>
              <h1 className="display-4 fw-bold">
                Smart Complaint Management System
              </h1>

              <p className="lead mt-3">
                Report public issues and track complaint status
                efficiently in real time.
              </p>

              <Button variant="primary" size="lg" className="me-3">
                Raise Complaint
              </Button>

              <Button variant="outline-primary" size="lg">
                Track Complaint
              </Button>
            </Col>

            <Col lg={6} className="text-center mt-4 mt-lg-0">
              <img
                src="https://cdn-icons-png.flaticon.com/512/1048/1048941.png"
                alt="Complaint"
                className="img-fluid"
                style={{ maxHeight: "350px" }}
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-5" style={{'background-color':'white'}}>
        <Container>
          <h2 className="text-center mb-4">
            Complaint Categories
          </h2>

          <Row className="g-4">
            <Col md={4}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3>🛣</h3>
                  <Card.Title>Road Issues</Card.Title>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3>💧</h3>
                  <Card.Title>Water Supply</Card.Title>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3>⚡</h3>
                  <Card.Title>Electricity</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Statistics */}
      <section className="bg-light py-5">
        <Container>
          <Row className="g-4 text-center">
            <Col md={4}>
              <Card>
                <Card.Body>
                  <h3>{stats.total}</h3>
                  <p>Total Complaints</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <h3>{stats.resolved}</h3>
                  <p>Resolved</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card>
                <Card.Body>
                  <h3>{stats.inprogress}</h3>
                  <p>In Progress</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Home;