import { Container, Table, Button } from "react-bootstrap";
import axios from "axios";
import { useEffect, useState } from "react";


function AdminDashboard() {
    const [complaints, setComplaints] = useState([]);

const updateStatus = async (id, status) => {
  try {
    await axios.put(
      `http://127.0.0.1:5000/complaints/${id}`,
      {
        status,
      }
    );

    fetchComplaints();
  } catch (error) {
    console.log(error);
  }
};

    useEffect(() => {
  fetchComplaints();
}, []);

const fetchComplaints = async () => {
  try {
    const response = await axios.get(
      "http://127.0.0.1:5000/complaints"
    );

    setComplaints(response.data);

  } catch (error) {
    console.log(error);
  }
};
  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Admin Dashboard</h2>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
  {complaints.map((complaint) => (
    <tr key={complaint.id}>
      <td>{complaint.id}</td>
      <td>{complaint.title}</td>
      <td>{complaint.category}</td>
      <td>{complaint.status}</td>

      <td>
  <select
    value={complaint.status}
    onChange={(e) =>
      updateStatus(complaint.id, e.target.value)
    }
  >
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="Resolved">Resolved</option>
  </select>
</td>
    </tr>
  ))}

  

</tbody>
      </Table>
    </Container>
  );
}

export default AdminDashboard;