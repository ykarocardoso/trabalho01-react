// src/App.jsx

import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ListaAlunos from './components/ListaAlunos';
import './App.css';

function App() {
  const seuNome = "SeuNome"; 

  return (
    <div className="App">
      <Header />
      <main>
        <h2>Boas-vindas, {seuNome}!</h2>
        <ListaAlunos />
      </main>
      <Footer />
    </div>
  );
}

export default App;