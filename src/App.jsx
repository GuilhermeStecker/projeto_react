import { useState } from "react";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Estudar React", concluida: false },
    { id: 2, texto: "Organizar meus estudos", concluida: true },
  ]);

  const [novaTarefa, setNovaTarefa] = useState("");

  function adicionarTarefa(e) {
    e.preventDefault();

    if (novaTarefa.trim() === "") return;

    setTarefas([
      ...tarefas,
      {
        id: Date.now(),
        texto: novaTarefa,
        concluida: false,
      },
    ]);

    setNovaTarefa("");
  }

  function excluirTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  }

  function concluirTarefa(id) {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    );
  }

  const concluidas = tarefas.filter((t) => t.concluida).length;
  const progresso = tarefas.length
    ? (concluidas / tarefas.length) * 100
    : 0;

  return (
    <div className="container">
      <div className="todo-card">
        <h1>Minha Todo List</h1>
        <p className="subtitulo">Organize suas tarefas e alcance seus objetivos.</p>

        <div className="progresso">
          <div className="progresso-info">
            <span>Seu progresso</span>
            <strong>{Math.round(progresso)}%</strong>
          </div>

          <div className="barra">
            <div
              className="barra-preenchida"
              style={{ width: `${progresso}%` }}
            ></div>
          </div>

          <p>{concluidas} de {tarefas.length} tarefas concluídas</p>
        </div>

        <form onSubmit={adicionarTarefa} className="formulario">
          <input
            type="text"
            placeholder="Digite uma nova tarefa..."
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
          />

          <button type="submit">+ Adicionar</button>
        </form>

        <h2>Minhas tarefas</h2>

        <div className="lista">
          {tarefas.length === 0 ? (
            <p className="vazio">Nenhuma tarefa cadastrada.</p>
          ) : (
            tarefas.map((tarefa) => (
              <div className="tarefa" key={tarefa.id}>
                <input
                  type="checkbox"
                  checked={tarefa.concluida}
                  onChange={() => concluirTarefa(tarefa.id)}
                />

                <span className={tarefa.concluida ? "concluida" : ""}>
                  {tarefa.texto}
                </span>

                <button
                  className="excluir"
                  onClick={() => excluirTarefa(tarefa.id)}
                >
                  Excluir
                </button>
              </div>
            ))
          )}
        </div>

        <footer>Organização é o primeiro passo para o sucesso.</footer>
      </div>
    </div>
  );
}

export default App;