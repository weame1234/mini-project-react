import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Alert } from 'react-bootstrap';

function validPassword(pw) {
  if (!pw) return false;
  const hasUpper = /[A-Z]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasDigit = /\d/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  return pw.length >= 8 && hasUpper && hasLower && hasDigit && hasSpecial;
}

export default function CreateAccount() {
  const [form, setForm] = useState({
    nom:'',prenom:'',age:'',admin:false,pseudo:'',MotDePasse:'',confirm:'',email:'',couleur:'maroon'
  });
  const [errors, setErrors] = useState([]);
  const nav = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = [];
    // required
    for (const k of ['nom','prenom','age','pseudo','MotDePasse','confirm','email']) {
      if (!form[k]) errs.push(`${k} est requis`);
    }
    if (form.MotDePasse !== form.confirm) errs.push('Les mots de passe ne correspondent pas');
    if (!validPassword(form.MotDePasse)) errs.push('Mot de passe non conforme (maj/min/chiffre/symbole/8+)');

    if (errs.length) { setErrors(errs); return; }

    try {
      const payload = {
        nom: form.nom,
        prenom: form.prenom,
        age: form.age,
        admin: form.admin,
        pseudo: form.pseudo,
        MotDePasse: form.MotDePasse,
        email: form.email,
        couleur: form.couleur
      };
      await api.post('', payload);
      nav('/login');
    } catch (err) {
      setErrors([err.message]);
    }
  };

  return (
    <Container className="mt-4" style={{maxWidth:700}}>
      <h2>Create account</h2>
      <Form onSubmit={handleSubmit}>
       <Form.Group className="mb-2">
         <Form.Label>Nom</Form.Label>
        <Form.Control name="nom" onChange={handleChange} />
      </Form.Group>


        <Form.Group className="mb-2">
          <Form.Label>Prénom</Form.Label>
          <Form.Control name="prenom" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Âge</Form.Label>
          <Form.Control name="age" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Check type="checkbox" label="Admin" name="admin" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Mot de passe</Form.Label>
          <Form.Control type="password" name="MotDePasse" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Confirmer mot de passe</Form.Label>
          <Form.Control type="password" name="confirm" onChange={handleChange} />
        </Form.Group>

        <Button type="submit">Create</Button>
      </Form>

      {errors.length > 0 && <Alert variant="danger" className="mt-3">
        <ul>{errors.map((e,i)=><li key={i}>{e}</li>)}</ul>
      </Alert>}
    </Container>
  );
}