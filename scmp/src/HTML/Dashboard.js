import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import CustomNavbar from "./Navbar";
import axios from "axios";
import { useEffect, useState } from "react";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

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
      <CustomNavbar />

      <Container className="mt-4">

        <h2 className="mb-4">
          Welcome, {user?.fullname} 👋
        </h2>

        <Row className="g-4">

          <Col md={3}>
            <Card className="shadow-sm text-center">
              <Card.Body>
                <h3>{stats.total}</h3>
                <p>Total Complaints</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="shadow-sm text-center">
              <Card.Body>
                <h3>{stats.pending}</h3>
                <p>Pending</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="shadow-sm text-center">
              <Card.Body>
                <h3>{stats.inprogress}</h3>
                <p>In Progress</p>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="shadow-sm text-center">
              <Card.Body>
                <h3>{stats.resolved}</h3>
                <p>Resolved</p>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <div className="mt-4">

          <Button
            as={Link}
            to="/profile"
            variant="outline-primary"
            className="me-2"
          >
            Profile
          </Button>

          <Button
            as={Link}
            to="/mycomplaints"
            variant="outline-primary"
            className="me-2"
          >
            My Complaints
          </Button>

          <Button
            as={Link}
            to="/create-complaint"
            className="me-2"
          >
            Raise Complaint
          </Button>

        </div>

      </Container>
    </>
  );
}

export default Dashboard;