import { Container, Table, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function MyComplaints() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
  fetchComplaints();
}, []);

const fetchComplaints = async () => {
  try {
    const response = await axios.get(
       `http://127.0.0.1:5000/mycomplaints/${user.id}`
    );

    setComplaints(response.data);

  } catch (error) {
    console.log(error);
  }
};

  return (
    <Container className="mt-4">
      <h2 className="mb-4">My Complaints</h2>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint.id}>
              <td>{complaint.id}</td>
              <td>{complaint.title}</td>
              <td>{complaint.status}</td>
              <td>{complaint.date}</td>
              <td>
                <Button
                  as={Link}
                  to={`/complaint/${complaint.id}`}
                  size="sm"
                >
                  View
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default MyComplaints;