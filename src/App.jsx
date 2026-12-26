import { useState } from "react";
import "./App.css";

function App() {
  const [paginaAtiva, setPaginaAtiva] = useState("Painel");
  const [projetos, setProjetos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  function renderizarPagina() {
    if (paginaAtiva === "Painel") {
      return (
        <>
          <h2>Painel</h2>

          <section>
            <h3>Visão geral</h3>

            <div className="dashboard-cards">
              <article>
                <h3>Projetos</h3>
                <p className="quantidade">08</p>
                <p>Projetos cadastrados</p>
              </article>
              <article>
                <h3>Tarefas</h3>
                <p className="quantidade">24</p>
                <p>Tarefas cadastradas</p>
              </article>
              <article>
                <h3>Em andamento</h3>
                <p className="quantidade">06</p>
                <p>Tarefas em execução</p>
              </article>
              <article>
                <h3>Concluídas</h3>
                <p className="quantidade">18</p>
                <p>Tarefas finalizadas</p>
              </article>
            </div>
          </section>
        </>
      );
    } else if (paginaAtiva === "Projetos") {
      return (
        <>
          <h2>Projetos</h2>

          <div className="formulario-projetos">
            <form onSubmit={cadastrarProjeto}>
              <label htmlFor="nome">Nome do projeto</label>
              <input
                type="text"
                id="nome"
                placeholder="Digite o nome do projeto"
                value={nome}
                onChange={(evento) => setNome(evento.target.value)}
              />

              <label htmlFor="descricao">Descrição</label>
              <input
                type="text"
                id="descricao"
                placeholder="Digite a descrição do projeto"
                value={descricao}
                onChange={(evento) => setDescricao(evento.target.value)}
              />
              <button type="submit">Cadastrar projeto</button>
            </form>
          </div>

          <div>
            {projetos.map((projeto, indice) => (
              <article key={projeto.id}>
                <h3>Projeto {indice + 1}</h3>
                <p>Identificador: {projeto.id}</p>
                <p>Nome: {projeto.nome || "Não informado"}</p>
                <p>Descrição: {projeto.descricao || "Não informado"}</p>
                <p>Status: {projeto.status || "Não definido"}</p>
              </article>
            ))}
          </div>
          <p>Quantidade de projetos: {projetos.length}</p>
        </>
      );
    } else if (paginaAtiva === "Tarefas") {
    } else if (paginaAtiva === "Configurações") {
    }

    return <h2>Página em desenvolvimento</h2>;
  }

  function identificadorAleatorio() {
    const identificador = Math.random() + new Date().getTime();
    return identificador;
  }

  function cadastrarProjeto(evento) {
    evento.preventDefault();

    const nomeLimpo = nome.trim().toLowerCase();
    const nomeIgual = projetos.some(
      (projeto) => projeto.nome.toLowerCase() === nomeLimpo,
    );

    const descricaoLimpa = descricao.trim();

    if (nomeLimpo === "" || nomeIgual || descricaoLimpa === "") {
      return;
    }

    const novoProjeto = {
      id: identificadorAleatorio(),
      nome: nome.trim(),
      descricao: descricao.trim(),
      status: "",
      prioridade: "",
      dataInicio: "",
      prazo: "",
    };

    setProjetos((anterior) => [...anterior, novoProjeto]);
    setNome("");
    setDescricao("");
  }

  return (
    <>
      <header className="cabecalho">
        <h1>Project Manager</h1>
      </header>

      <div className="layout">
        <aside className="barra-lateral">
          <nav>
            <ul>
              <li>
                <a
                  href="#"
                  onClick={() => setPaginaAtiva("Painel")}
                  className={paginaAtiva === "Painel" ? "ativo" : ""}
                  aria-current={paginaAtiva === "Painel" ? "page" : undefined}
                >
                  Painel
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => setPaginaAtiva("Projetos")}
                  className={paginaAtiva === "Projetos" ? "ativo" : ""}
                  aria-current={paginaAtiva === "Projetos" ? "page" : undefined}
                >
                  Projetos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => setPaginaAtiva("Tarefas")}
                  className={paginaAtiva === "Tarefas" ? "ativo" : ""}
                  aria-current={paginaAtiva === "Tarefas" ? "page" : undefined}
                >
                  Tarefas
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={() => setPaginaAtiva("Configurações")}
                  className={paginaAtiva === "Configurações" ? "ativo" : ""}
                  aria-current={
                    paginaAtiva === "Configurações" ? "page" : undefined
                  }
                >
                  Configurações
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <main className="conteudo-principal">{renderizarPagina()}</main>
      </div>
    </>
  );
}

export default App;
