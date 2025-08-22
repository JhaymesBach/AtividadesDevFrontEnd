import React from 'react';

const estiloCartao = {
  border: '1px solid #ccc',
  padding: '10px',
  borderRadius: '8px',
  maxWidth: '250px',
  marginBottom: '1rem',
};

function CartaoPessoa({ nome, idade, profissao }) {
  return (
    <div style={estiloCartao}>
      <h2>{nome}</h2>
      <p>Idade: {idade}</p>
      <p>Profissão: {profissao}</p>
    </div>
  );
}

export default CartaoPessoa;
