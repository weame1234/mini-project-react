import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';
import api from '../api';
import { Form, Button } from 'react-bootstrap';

export default function ModifyColor() {
  const user = useSelector((state) => state.user.current);
  const [color, setColor] = useState(user?.couleur || 'red');
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    try {
      // مهم: نرسلو جميع الحقول بالضبط كما هما فـ MockAPI
      const updatedUser = {
        nom: user.nom,
        age: user.age,
        admin: user.admin,
        MotDePasse: user.MotDePasse,
        pseudo: user.pseudo,
        prenom: user.prenom,
        couleur: color,   // اللون الجديد
        Devise: user.Devise,
        Pays: user.Pays,
        avatar: user.avatar,
        email: user.email,
        photo: user.photo,
        id: user.id,
        title: user.title,
        description: user.description,
        status: user.status,
        demandes: user.demandes
      };

      // نرسل الـ PUT
      const res = await api.put(`/${user.id}`, updatedUser);

      // نحدّث Redux
      dispatch(setUser(res.data));

      alert("Couleur modifiée avec succès !");
    } catch (error) {
      console.log(error);
      alert("Erreur lors du changement de couleur");
    }
  };

  return (
    <div>
      <h3>Modifier la couleur</h3>
     <p></p>
      <Form onSubmit={handleSubmit}>
        <Form.Select
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="mb-3"
        >
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="gray">Gray</option>
          <option value="orange">Orange</option>
          <option value="maroon">Maroon</option>
          <option value="yellow">yellow</option>
          <option value="white">white</option>

          
        </Form.Select>

        <Button type="submit">Valider</Button>
      </Form>
    </div>
  );
}