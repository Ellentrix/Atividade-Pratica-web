
import Cabecalho from "./components/cabbecalho";
import CartaoPerfil from "./components/CartaoPerfil";
import Rodape from "./components/Rodape";
import ladybug from "./assets/Ladybug.jpg";

function App() {
  return (
    <div className="pagina">
      <img
        src={ladybug}
        alt="Ladybug"
        className="imagem-lateral"
      />

      <Cabecalho />

      <main className="container my-5">
        <h2 className="text-center mb-4">
          Conheça nossos heróis
        </h2>

        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <CartaoPerfil />
          </div>
        </div>
      </main>

      <Rodape />
    </div>
  );
}

export default App;