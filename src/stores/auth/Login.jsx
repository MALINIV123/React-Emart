import React, { useState } from 'react';
import { Alert, Button, Col, Container, FloatingLabel, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Login = () => {

  const { setLog } = useCart();
  const navigate = useNavigate();

  const [user, setUser] = useState({ email: "", password: "" });

  const [msg, setMsg] = useState({
    show: false,
    type: "",
    text: ""
  });

  const normalizeEmail = (email) =>
    email.trim().toLowerCase().replace(/^www\./, "");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg({ show: false });

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const email = normalizeEmail(user.email);

    const foundUser = users.find(
      u => u.email === email && u.password === user.password
    );

    if (!foundUser) {
      setMsg({
        show: true,
        type: "danger",
        text: "Invalid email or password!"
      });
      return;
    }

    localStorage.setItem("loggedUser", JSON.stringify(foundUser));
    setLog(foundUser);

    setMsg({
      show: true,
      type: "success",
      text: "Login successful!"
    });

    setTimeout(() => navigate("/"), 1000);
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

      <h2 className="text-danger mt-3">Login</h2>

      <Form onSubmit={handleSubmit}>
        <Row className="justify-content-center">
          <Col md={7}>
            <FloatingLabel label="Email" className="mb-3">
              <Form.Control name="email" type="email"
                value={user.email} onChange={handleChange} required />
            </FloatingLabel>

            <FloatingLabel label="Password" className="mb-3">
              <Form.Control name="password" type="password"
                value={user.password} onChange={handleChange} required />
            </FloatingLabel>

            <Button variant="danger" size="lg" type="submit">
              Login
            </Button>
          </Col>
        </Row>
      </Form>
    </section>
  );
};

export default Login;
