import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import user from "../../assets/user.jpg"
import "./navbar.css"
function NavScrollExample() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#" className='fs-2 fw-bold ms-5 navbar-color '>
                <i className="fa-solid fa-book mx-2 ms-3"></i>todo</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="ms-auto me-5 my-3 fs-6 my-lg-0"
                        style={{ maxHeight: '70px' }}
                        navbarScroll
                    >
                        <Nav.Link href="#action1" className='ms-2 mt-3 pt-1 fs-6 fw-bold navbar-color'>Home</Nav.Link>
                        <Nav.Link href="#action1" className='ms-2 mt-3 fs-6 pt-1 fw-bold navbar-color'>About US</Nav.Link>
                        <Nav.Link href="#action1" className='ms- mt-1 fs-6 fw-bold navbar-color '><button  className='btn btn-1 fw-bold'>Sign Up</button></Nav.Link>
                        <Nav.Link href="#action1" className='ms- mt-1 fs-6 fw-bold navbar-color'><button  className='btn btn-1 fw-bold'>Sign in</button></Nav.Link>
                        <Nav.Link href="#action2" className='ms- mt-1 fs-6 fw-bold navbar-color'><button  className='btn btn-1 fw-bold'>Logout</button></Nav.Link>
                        <Nav.Link href="#action2" ><img src={user} width="55px" className='ms- user-img bn bt-2 rounded fs-6 fw-bold navbar-color' height="50px" alt="" /> 
                        </Nav.Link>


                    </Nav>

                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavScrollExample;