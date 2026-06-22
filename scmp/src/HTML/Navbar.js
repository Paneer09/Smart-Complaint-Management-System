// import { Navbar, Nav, Container, Button } from "react-bootstrap";
// import {Link} from "react-router-dom"

// function CustomNavbar() {
//   return (
//     <Navbar bg="primary" variant="dark" expand="lg" sticky="top">
//       <Container>
//         <Navbar.Brand href="/">
//           SCMS
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="basic-navbar-nav" />

//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="ms-auto">

//             <Nav.Link href="/">Home</Nav.Link>

//             <Nav.Link href="#about">
//               About
//             </Nav.Link>

//             <Nav.Link href="#contact">
//               Contact
//             </Nav.Link>

//             <Button
//                as={Link}
//                  to="/login"
//                 variant="outline-light"
//               className="ms-2"
//             >
//               Login
//             </Button>

 

//             <Button
//             as={Link}
//               to="/admin"
//           variant="warning"
//         className="ms-2"
//         >
//         Admin
//         </Button>



//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default CustomNavbar;

import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

function CustomNavbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Navbar bg="primary" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          SCMS
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <Nav.Link href="#about">
              About
            </Nav.Link>

            <Nav.Link href="#contact">
              Contact
            </Nav.Link>

            <Button
              as={Link}
              to="/admin"
              variant="warning"
              className="ms-2"
            >
              Admin
            </Button>

            {!user ? (
              <Button
                as={Link}
                to="/login"
                variant="outline-light"
                className="ms-2"
              >
                Login
              </Button>
            ) : (
              <>
                <Navbar.Text className="mx-3 text-white">
                  Welcome, <strong>{user.fullname}</strong>
                </Navbar.Text>

                <Button
                  variant="danger"
                  className="ms-2"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;