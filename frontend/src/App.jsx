import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Container, Navbar, Nav, Row, Col, Card, Button, Form, Table } from 'react-bootstrap';
import { FaHome, FaUserPlus, FaList, FaTrash, FaGraduationCap } from 'react-icons/fa';
import axios from 'axios';
import './App.css';

// --- CONFIGURATION ---
const API_URL = 'https://student-hub-api.vercel.app/api/students';

// --- PAGE 1: HOME PAGE ---
const HomePage = () => (
  <Container className="text-center d-flex flex-column justify-content-center" style={{ minHeight: '80vh' }}>
    <h1 style={{ fontSize: '4rem', fontWeight: 'bold' }}>
      Student<span className="pink-text">Hub</span>
    </h1>
    <p className="mx-auto mb-5" style={{ maxWidth: '600px', color: '#b0b0b0', fontSize: '1.2rem' }}>
      A modern, centralized platform for academic administrators to manage student enrollments, 
      track courses, and maintain student records with ease and precision.
    </p>
    <div className="d-flex justify-content-center gap-3">
      <Link to="/add">
        <Button className="btn-pink btn-lg"><FaUserPlus className="me-2"/>Enroll New Student</Button>
      </Link>
      <Link to="/list">
        <Button className="btn-outline-pink btn-lg"><FaList className="me-2"/>View Student Registry</Button>
      </Link>
    </div>
  </Container>
);

// --- PAGE 2: ADD STUDENT FORM ---
const AddStudentPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', age: '', course: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      alert('Student added successfully!');
      navigate('/list'); // Redirect to table after adding
    } catch (err) {
      alert('Error adding student');
    }
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4"><FaUserPlus className="pink-text me-2"/> Enrollment <span className="pink-text">Form</span></h2>
      <Card className="glass-card p-4">
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6} className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control className="bg-dark text-white border-secondary" type="text" 
                onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            </Col>
            <Col md={6} className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control className="bg-dark text-white border-secondary" type="email" 
                onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </Col>
          </Row>
          <Row>
            <Col md={6} className="mb-3">
              <Form.Label>Age</Form.Label>
              <Form.Control className="bg-dark text-white border-secondary" type="number" 
                onChange={(e) => setFormData({...formData, age: e.target.value})} />
            </Col>
            <Col md={6} className="mb-3">
              <Form.Label>Target Course</Form.Label>
              <Form.Control className="bg-dark text-white border-secondary" type="text" 
                onChange={(e) => setFormData({...formData, course: e.target.value})} />
            </Col>
          </Row>
          <Button type="submit" className="btn-pink w-100 mt-3">Submit Registration</Button>
        </Form>
      </Card>
    </Container>
  );
};

// --- PAGE 3: STUDENT LIST TABLE ---
const StudentListPage = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(API_URL);
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    if(window.confirm("Are you sure you want to delete this record?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4"><FaList className="pink-text me-2"/> Student <span className="pink-text">Registry</span></h2>
      <Card className="glass-card p-4">
        <Table responsive variant="dark" hover>
          <thead>
            <tr style={{ borderBottom: '2px solid #ff2e63' }}>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Age</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? students.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>{s.age}</td>
                <td className="text-center">
                  <Button variant="outline-danger" size="sm" onClick={() => deleteStudent(s.id)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="5" className="text-center py-4">No students enrolled yet.</td></tr>
            )}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  return (
    <Router>
      <Navbar variant="dark" className="navbar-custom">
        <Container>
          <Navbar.Brand as={Link} to="/" style={{ fontWeight: 'bold' }}>
            <FaGraduationCap className="pink-text me-2" size={30}/> 
            STUDENT<span className="pink-text">HUB</span>
          </Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/"><FaHome /> Home</Nav.Link>
            <Nav.Link as={Link} to="/add"><FaUserPlus /> Enroll</Nav.Link>
            <Nav.Link as={Link} to="/list"><FaList /> Registry</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/add" element={<AddStudentPage />} />
        <Route path="/list" element={<StudentListPage />} />
      </Routes>
    </Router>
  );
}

export default App;