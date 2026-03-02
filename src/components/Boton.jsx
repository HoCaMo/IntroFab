function Boton() {
  return (
    <div
      className="card md-9"
      style={{
        maxWidth: "350px",
        backgroundColor: "#f1ebe5",
        padding: "60px 50px",
      }}
    >
      <div className="card-body">
        <div className="d-flex flex-column gap-5">
          <button type="button" className="btn btn-outline-primary">
            Sobre mí
          </button>
          <button type="button" className="btn btn-outline-primary">
            Estudios
          </button>
          <button type="button" className="btn btn-outline-primary">
            Certificados
          </button>
          <button type="button" className="btn btn-outline-primary">
            Constancias
          </button>
        </div>
      </div>
    </div>
  );
}

export default Boton;
