import miImagen from "../Image/FabrizioF.jpg";

function CardH() {
  return (
    <>
      <div style={{ maxWidth: "540px", backgroundColor: "#cdcfc0" }}>
        <div className="row align-items-center">
          <div className="col-md-4 d-flex justify-content-center">
            <div
              style={{
                border: "2px solid #423f32",
                padding: "20px",
              }}
            >
              <img
                src={miImagen}
                className="img-fluid"
                alt="Mi imagen"
                style={{ maxWidth: "120px" }}
              />
            </div>
          </div>

          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title">Salinas Huaman, Fabrizio Santiago</h5>

              <ul className="lista-perfil">
                <li>Abogado</li>
                <li>Correo: fabriziosalinas1102@gmail.com</li>
                <li>DNI: 71118775 </li>
                <li>Lima, Perú</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .lista-perfil {
            list-style-type: disc;
            padding-left: 25px;
          }

          .lista-perfil li::marker {
            color: #000000;
            font-size: 1.2em;
          }
        `}
      </style>
    </>
  );
}

export default CardH;
