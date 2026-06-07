import CardFG from "./components/CardFrancoGuevara/CardFG"; 
import CardSL from "./components/CardStellaLoreto/CardSL";
import CardPrueba from "./components/CardPrueba/CardPrueba";

function App() {
  return (
    <>
      <h1 className="title">Frontend-202507</h1>
      <main className="main-container">
        <CardFG />
        <CardPrueba />
        <CardSL />
      </main>
    </>
  );
}

export default App;
