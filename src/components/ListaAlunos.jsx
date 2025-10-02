
import React, { useState } from 'react';


const alunosIniciais = [
  { id: 1, nome: 'Ana Silva', matricula: '202301', curso: 'Engenharia de Software' },
  { id: 2, nome: 'Bruno Costa', matricula: '202302', curso: 'Ciência da Computação' },
  { id: 3, nome: 'Carla Dias', matricula: '202303', curso: 'Sistemas de Informação' },
  { id: 4, nome: 'Daniel Farias', matricula: '202304', curso: 'Análise e Des. de Sistemas' },
];

/** 
 * @param {object} props
 * @param {object} props.aluno
 * @param {function} props.onDelete
 */
function CardAluno({ aluno, onDelete }) {
  return (
    <div className="card">
      <h3>{aluno.nome}</h3>
      <p>Matrícula: {aluno.matricula}</p>
      <p>Curso: {aluno.curso}</p>
      <button onClick={() => onDelete(aluno.id)}>Remover</button>
    </div>
  );
}


function ListaAlunos() {
  const [contador, setContador] = useState(0);

  const [alerta, setAlerta] = useState({ visivel: false, tipo: '', mensagem: '' });

  const [alunos, setAlunos] = useState(alunosIniciais);

  const handleButtonClick = () => {
    setContador(contador + 1);
  };

  const mostrarAlertaVerde = () => {
    setAlerta({ visivel: true, tipo: 'sucesso', mensagem: 'Ação executada com sucesso!' });
    setTimeout(() => setAlerta({ visivel: false, tipo: '', mensagem: '' }), 3000);
  };

  const mostrarAlertaVermelho = () => {
    setAlerta({ visivel: true, tipo: 'erro', mensagem: 'Ação falhou!' });
    setTimeout(() => setAlerta({ visivel: false, tipo: '', mensagem: '' }), 3000);
  };

  const removerAluno = (id) => {
    const novaLista = alunos.filter(aluno => aluno.id !== id);
    setAlunos(novaLista);
    mostrarAlertaVerde(); 
  };

  return (
    <div className="container">
    
      {alerta.visivel && (
        <div className={`alerta ${alerta.tipo}`}>
          {alerta.mensagem}
        </div>
      )}

      <h2>Botões de Exemplo</h2>
      <button onClick={handleButtonClick}>
        Você clicou {contador} vezes
      </button>
      
      <button onClick={mostrarAlertaVerde}>Mostrar Alerta Verde</button>
      <button onClick={mostrarAlertaVermelho}>Mostrar Alerta Vermelho</button>

      <h2>Lista de Alunos</h2>
      <div className="lista-cards">
        {alunos.map(aluno => (
          <CardAluno key={aluno.id} aluno={aluno} onDelete={removerAluno} />
        ))}
      </div>
    </div>
  );
}

export default ListaAlunos;