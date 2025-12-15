import React, { useState } from 'react';
import { Alert, Button, Col, Container, FloatingLabel, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Signup = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    admin: false
  });

  const [cfPass, setCfPass] = useState("");

  const [msg, setMsg] = useState({
    show: false,
    type: "",
    text: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const normalizeEmail = (email) =>
    email.trim().toLowerCase().replace(/^www\./, "");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg({ show: false });

    if (user.password !== cfPass) {
      setMsg({
        show: true,
        type: "warning",
        text: "Password does not match!"
      });
      return;
    }

    const normalizedEmail = normalizeEmail(user.email);
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.some(u => u.email === normalizedEmail);
    if (exists) {
      setMsg({
        show: true,
        type: "danger",
        text: "Email already registered!"
      });
      return;
    }

    users.push({ ...user, email: normalizedEmail });
    localStorage.setItem("users", JSON.stringify(users));

    setMsg({
      show: true,
      type: "success",
      text: "Signup successful! Redirecting to login..."
    });

    setUser({ name: "", email: "", password: "", admin: false });
    setCfPass("");

    setTimeout(() => navigate("/login"), 2000);
  };

  return (
    <section className="text-center mt-5">

      {msg.show && (
        <Container>
          <Row className="justify-content-center">
            <Col md={7}>
              <Alert variant={msg.type} dismissible
                onClose={() => setMsg({ ...msg, show: false })}>
                {msg.text}
              </Alert>
            </Col>
          </Row>
        </Container>
      )}

      <h2 className="text-danger mt-3">Signup</h2>

      <Form onSubmit={handleSubmit}>
        <Row className="justify-content-center">
          <Col md={7}>
            <FloatingLabel label="Name" className="mb-3">
              <Form.Control name="name" value={user.name}
                onChange={handleChange} required />
            </FloatingLabel>

            <FloatingLabel label="Email" className="mb-3">
              <Form.Control name="email" type="email"
                value={user.email} onChange={handleChange} required />
            </FloatingLabel>

            <FloatingLabel label="Password" className="mb-3">
              <Form.Control name="password" type="password"
                value={user.password} onChange={handleChange} required />
            </FloatingLabel>

            <FloatingLabel label="Confirm Password" className="mb-3">
              <Form.Control type="password"
                value={cfPass} onChange={e => setCfPass(e.target.value)} required />
            </FloatingLabel>

            <Button variant="danger" size="lg" type="submit">
              Signup
            </Button>
          </Col>
        </Row>
      </Form>
    </section>
  );
};

export default Signup;
