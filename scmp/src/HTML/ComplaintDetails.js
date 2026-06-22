import { Container, Card, Badge } from "react-bootstrap";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ComplaintDetails() {

  const { id } = useParams();

  console.log(id);

  const [complaint, setComplaint] = useState({});

  useEffect(() => {
  fetchComplaint();
}, []);

const fetchComplaint = async () => {
  try {
    const response = await axios.get(
      `http://127.0.0.1:5000/complaints/${id}`
    );

    console.log("API Response:", response.data);

    setComplaint(response.data);

  } catch (error) {
    console.log(error);
  }
};


  return (
    <Container className="mt-4">
      <Card className="shadow">
        <Card.Body>
<h2>{complaint.title}</h2>

<p>
  <strong>Category:</strong> {complaint.category}
</p>

<p>
  <strong>Description:</strong> {complaint.description}
</p>

<p>
  <strong>Location:</strong> {complaint.location}
</p>

<p>
  <strong>Priority:</strong> {complaint.priority}
</p>

<p>
  <strong>Status:</strong> {complaint.status}
</p>

          {/* <p>
            <strong>Date:</strong> 18-06-2026
          </p> */}

          <img
            src="https://via.placeholder.com/600x300"
            alt="Complaint"
            className="img-fluid rounded"
          />
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ComplaintDetails;