import React, { useEffect, useState } from 'react';
import api from '../api';
import { Table, Button, Modal, Form } from 'react-bootstrap';

export default function UsersList(){
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const fetchData = async () => {
    const res = await api.get('');
    setUsers(res.data);
  };

  useEffect(()=>{ fetchData() }, []);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cet utilisateur ?')) return;
    await api.delete(`/${id}`);
    fetchData();
  };

  const handleOpenEdit = (u) => {
    setEditing(u);
    setForm({...u});
    setShow(true);
  };

  const handleSave = async () => {
    if (editing) {
      await api.put(`/${editing.id}`, form);
    } else {
      await api.post('', form);
    }
    setShow(false);
    fetchData();
  };

  return (
    <div>
      <h3>Liste des utilisateurs</h3>
      <Button className="mb-2" onClick={()=>{ setEditing(null); setForm({}); setShow(true); }}>Ajouter utilisateur</Button>
      <Table striped bordered>
        <thead><tr><th>Nom</th><th>Prénom</th><th>Email</th><th>Admin</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.nom}</td>
              <td>{u.prenom}</td>
              <td>{u.email}</td>
              <td>{String(u.admin)}</td>
              <td>
                <Button size="sm" onClick={()=>handleOpenEdit(u)}>Edit</Button>{' '}
                <Button size="sm" variant="danger" onClick={()=>handleDelete(u.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={()=>setShow(false)}>
        <Modal.Header closeButton><Modal.Title>{editing ? 'Editer' : 'Ajouter'}</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2"><Form.Label>Nom</Form.Label><Form.Control value={form.nom || ''} onChange={e=>setForm({...form, nom: e.target.value})} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Prénom</Form.Label><Form.Control value={form.prenom || ''} onChange={e=>setForm({...form, prenom: e.target.value})} /></Form.Group>
            <Form.Group className="mb-2"><Form.Label>Email</Form.Label><Form.Control value={form.email || ''} onChange={e=>setForm({...form, email: e.target.value})} /></Form.Group>
            <Form.Group className="mb-2"><Form.Check type="checkbox" label="Admin" checked={form.admin || false} onChange={e=>setForm({...form, admin: e.target.checked})} /></Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={()=>setShow(false)}>Fermer</Button>
          <Button onClick={handleSave}>Enregistrer</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
