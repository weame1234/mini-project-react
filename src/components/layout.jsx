import React from 'react';
import HeaderSection from './HeaderSection';
import NavigationBar from './NavigationBar';
import Footer from './Footer';
import { Container } from 'react-bootstrap';

export default function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <HeaderSection />
      <NavigationBar />

      {/* MAIN CONTENT - pousse le footer en bas */}
      <div style={{ flex: 1 }}>
        <Container className="app-bg py-4">
          {children}
        </Container>
      </div>

      {/* FOOTER TOUJOURS EN BAS */}
      <Footer />
    </div>
  );
}