import axios from "axios";
import { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

function Register() {

const [fullname, setFullname] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/register",
      {
        fullname,
        email,
        phone,
        password,
      }
    );

    alert(response.data.message);
  } catch (error) {
    alert("Registration Failed");
    console.log(error);
  }
};

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={5}>
          <Card className="shadow">
            <Card.Body>
              <h2 className="text-center mb-4">Register</h2>

              <Form onSubmit={handleRegister}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
  type="tel"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" />
                </Form.Group>

                

                <Button type="submit" variant="primary" className="w-100">
                  Register
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}



export default Register;