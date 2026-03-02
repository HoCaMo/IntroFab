import Boton from "./components/Boton";
import CardH from "./components/CardH";

function App() {
  return (
    <div
      className="d-flex justify-content-center align-items-center gap-4 align-items-start p-4"
      style={{
        backgroundColor: "#cdcfc0",
        minHeight: "100vh",
        gap: "120px",
      }}
    >
      <CardH />
      <Boton />
    </div>
  );
}

export default App;
