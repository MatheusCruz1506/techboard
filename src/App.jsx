import { useState } from "react";
import "./App.css";
import { Banner } from "./components/Banner";
import { CardEvento } from "./components/card-evento";
import { FormularioDeEventos } from "./components/FormularioDeEventos";
import { Tema } from "./components/Tema";

function App() {
  const temas = [
    {
      nome: "front-end",
      id: 0,
    },
    {
      nome: "back-end",
      id: 1,
    },
    {
      nome: "devops",
      id: 2,
    },
    {
      nome: "inteligencia artificial",
      id: 3,
    },
    {
      nome: "data science",
      id: 4,
    },
    {
      nome: "cloud",
      id: 5,
    },
  ];
  const [eventos, setEventos] = useState([
    {
      capa: "/Imagem.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
      texto:
        "Valorizando e impulsionando a participação feminina no desenvolvimento front-end.",
    },
  ]);
  function adicionarEvento(evento) {
    setEventos([...eventos, evento]);
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <FormularioDeEventos temas={temas} aoSubmeter={adicionarEvento} />
      <section className="container">
        {temas.map((tema) => {
          if (
            !eventos.some((evento) => {
              return evento.tema.id == tema.id;
            })
          ) {
            return null;
          }
          return (
            <section key={tema.id}>
              <Tema tema={tema.nome} />
              <div className="eventos">
                {eventos
                  .filter((evento) => {
                    return evento.tema.id == tema.id;
                  })
                  .map((evento, index) => {
                    return <CardEvento evento={evento} key={index} />;
                  })}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}

export default App;
