import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import CreateAccount from './pages/createAccount';
import Home from './pages/Home';
import Profile from './pages/Profile';
import ModifyColor from './pages/ModifyColor';
import UsersList from './pages/UsersList';
import Requests from './pages/Requests';
import { useSelector } from 'react-redux';

function Protected({ children }) {
  const user = useSelector(s => s.user.current);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
//  const user = useSelector((state) => state.user.current);

 

export default function App() {
     const user = useSelector((state) => state.user.current);
  return (
     <div
      style={{
        backgroundColor: user?.couleur || "white",
        minHeight: "100vh",
        transition: "0.3s",
      }}
      >
    <Layout>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/create" element={<CreateAccount />} />

        <Route path="/" element={<Protected><Home /></Protected>} />
        <Route path="/profile" element={<Protected><Profile /></Protected>} />
        <Route path="/modify-color" element={<Protected><ModifyColor /></Protected>} />
        <Route path="/users" element={<Protected><UsersList /></Protected>} />
        <Route path="/requests" element={<Protected><Requests /></Protected>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
    </div>
  );
}