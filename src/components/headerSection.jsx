import React from 'react';
import { Navbar, Container } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { clearUser } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';

export default function HeaderSection(){
  const user = useSelector(s => s.user.current);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const handleLogout = () => {
    dispatch(clearUser());
    nav('/login');
  };

  return (
    <Navbar bg="dark" variant="dark">
      <Container>
       <Navbar.Brand>
        <img src="/logo.png" height="40" className="me-4" />
         WK Panel
       </Navbar.Brand>
        <div style={{color:'white'}}>
          {user && <span>{user.nom} {user.prenom} &nbsp;</span>}
          {user && <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Se Déconnecter</button>}
        </div>
      </Container>
    </Navbar>
  );
}