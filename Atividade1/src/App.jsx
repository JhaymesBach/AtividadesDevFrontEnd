import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react';
import Produto from './Produto';
import CartaoPessoa from './CartaoPessoa';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Treinando Componentes</h1>
      
      <Produto nome="Arroz" preco={10} />
      <Produto nome="Feijão" preco={7.5} />

      <CartaoPessoa nome="Maria" idade={25} profissao="Designer" />
      <CartaoPessoa nome="João" idade={30} profissao="Programador" />
    </div>
  );
}

export default App;
