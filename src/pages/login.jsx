import React, { useState } from 'react';
import api from '../api';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Form, Button, Alert } from 'react-bootstrap';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [errors, setErrors] = useState([]);
  const dispatch = useDispatch();
  const nav = useNavigate();

  // ------------------------
  //  FUNCTION handleSubmit
  // ------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    if (!username || !password) {
      setErrors(['Email et mot de passe obligatoires']);
      return;
    }

    try {
      // نجيب جميع المستخدمين
      const res = await api.get('');
      const users = res.data;

      // كنقلب على المستخدم
      const user = users.find(
        (u) => u.email === username && u.MotDePasse === password
      );

      if (user) {
        dispatch(setUser(user));
        nav('/');
      } else {
        setAttempts((prev) => prev + 1);
        setErrors(['Email ou mot de passe incorrect']);
      }
    } catch (err) {
      setErrors(['Erreur serveur : ' + err.message]);
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: 600 }}>
      <h2>Login</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Mot de passe</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button type="submit" disabled={attempts >= 3}>
          LOGIN
        </Button>

        {errors.length > 0 && (
          <Alert variant="danger" className="mt-3">
            <ul>
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </Alert>
        )} 
      </Form>

      <div className="mt-3">
        <Link to="/create">Create an account</Link>
      </div>
    </Container>
  );
}