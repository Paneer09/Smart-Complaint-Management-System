import { Container, Card, Form, Button } from "react-bootstrap";
import axios from "axios";
import { useState } from "react";


function CreateComplaint() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [title, setTitle] = useState("");
const [category, setCategory] = useState("");
const [description, setDescription] = useState("");
const [location, setLocation] = useState("");
const [priority, setPriority] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/complaints",
      {
        title,
        category,
        description,
        location,
        priority,
        user_id: user.id
      }
    );

    alert(response.data.message);

    setTitle("");
    setCategory("");
    setDescription("");
    setLocation("");
    setPriority("");

  } catch (error) {
    alert("Failed to Submit Complaint");
    console.log(error);
  }
};

  return (
    <Container className="my-5">
      <Card className="shadow">
        <Card.Body>
          <h2 className="text-center mb-4">
            Raise a New Complaint
          </h2>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Complaint Title</Form.Label>
              <Form.Control
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter complaint title"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
              value={category}
            onChange={(e) => setCategory(e.target.value)}
              >
                <option>Select Category</option>
                <option>Road Issues</option>
                <option>Water Supply</option>
                <option>Street Lights</option>
                <option>Garbage Collection</option>
                <option>Electricity</option>
                <option>Others</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                 value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select
               value={priority}
              onChange={(e) => setPriority(e.target.value)}
              >
                <option>Select Priority</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Upload Image</Form.Label>
              <Form.Control type="file" />
            </Form.Group>

            <Button
                type="submit"
              variant="primary"
              className="w-100"
            >
              Submit Complaint
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default CreateComplaint;