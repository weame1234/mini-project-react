import React from 'react';
import { useSelector } from 'react-redux';

export default function Profile(){
  const user = useSelector(s => s.user.current);
  if(!user) return null;

  return (
    <div>
      <h3>Mon profile</h3>
      <ul>
        <li>Nom: {user.nom}</li>
        <li>Prénom: {user.prenom}</li>
        <li>Email: {user.email}</li>
        <li>Age: {user.age}</li>
        <li>Couleur préférée: {user.couleur}</li>
      </ul>
    </div>
  );
}