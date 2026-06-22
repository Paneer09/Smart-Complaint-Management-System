import { Container, Card, Form, Button } from "react-bootstrap";

function Profile() {
  return (
    <Container className="mt-5">
      <Card className="shadow">
        <Card.Body>

          <h2 className="text-center mb-4">
            My Profile
          </h2>

          <div className="text-center mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Profile"
              width="120"
              className="rounded-circle"
            />
          </div>

          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value="John Doe"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value="john@gmail.com"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                value="9876543210"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value="Nagercoil, Tamil Nadu"
              />
            </Form.Group>

            <Button variant="primary">
              Update Profile
            </Button>

            <Button
              variant="danger"
              className="ms-2"
            >
              Logout
            </Button>
          </Form>

        </Card.Body>
      </Card>
    </Container>
  );
}

export default Profile;