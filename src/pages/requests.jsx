import React, { useEffect, useState } from 'react';
import api from '../api';
import { useSelector } from 'react-redux';
import { Form, Button, ListGroup } from 'react-bootstrap';

// NOTE: mockapi ne prévoit pas un endpoint separate pour demandes.
// Ici on simule en stockant `demandes` localement sur chaque utilisateur
export default function Requests(){
  const user = useSelector(s => s.user.current);
  const [demandes, setDemandes] = useState([]);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  useEffect(()=>{
    // load demandes depuis champ user.demandes si existe
    if (user && user.demandes) setDemandes(user.demandes);
  }, [user]);

  const addDemande = async () => {
    const d = { id: Date.now().toString(), title, desc, status: 'En attente' };
    // si API réelle: créer endpoint demandes. Ici on met à jour l'utilisateur
    const updatedUser = {...user, demandes: [...(user.demandes||[]), d]};
    await api.put(`/${user.id}`, updatedUser);
    setDemandes(prev => [...prev, d]);
    setTitle(''); setDesc('');
  };

  const cancelDemande = async (id) => {
    const newList = demandes.filter(d=>d.id!==id);
    const updatedUser = {...user, demandes: newList};
    await api.put(`/${user.id}`, updatedUser);
    setDemandes(newList);
  };

  return (
    <div>
      <h3>Mes demandes</h3>
      <Form>
        <Form.Group className="mb-2">
          <Form.Control placeholder="Titre" value={title} onChange={e=>setTitle(e.target.value)} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Control placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        </Form.Group>
        <Button onClick={addDemande}>Ajouter demande</Button>
      </Form>

      <ListGroup className="mt-3">
        {demandes.map(d => (
          <ListGroup.Item key={d.id}>
            <div className="d-flex justify-content-between">
              <div>
                <b>{d.title}</b><div>{d.desc}</div>
                <small>Status : {d.status}</small>
              </div>
              {d.status === 'En attente' && (
                <div>
                  <Button variant="danger" size="sm" onClick={()=>cancelDemande(d.id)}>Annuler</Button>
                </div>
              )}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}