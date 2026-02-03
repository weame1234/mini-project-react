import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NavigationBar(){
  const user = useSelector(s => s.user.current);
  const isAdmin = user && user.admin;

  return (
    <Nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="nav-link" to="/">Accueil</Link>
        <Link className="nav-link" to="/profile">Profile</Link>
        <Link className="nav-link" to="/modify-color">Modifier Couleur</Link>
        {isAdmin && <Link className="nav-link" to="/users">Liste Utilisateurs</Link>}
        <Link className="nav-link" to="/requests">Demandes</Link>
      </div>
    </Nav>
  );
}