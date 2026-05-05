import { useState } from "react";
import peliculasData from "./data/peliculas.json";
import disponibilidadData from "./data/disponibilidad.json";

function App() {
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [asientoSeleccionado, setAsientoSeleccionado] = useState(null);

  const sala = peliculaSeleccionada
    ? disponibilidadData.disponibilidad.find(
        (d) => d.peliculaId === peliculaSeleccionada.id
      )
    : null;

  return (
    <div className="min-h-screen flex flex-col">

      <header className="bg-blue-600 text-white text-center p-4 text-xl font-bold">
         Boletería Express
      </header>

      <main className="flex-grow p-4">

        {!peliculaSeleccionada ? (
          <>
            <h1 className="text-2xl mb-4">Cartelera</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {peliculasData.peliculas.map((peli) => (
                <div key={peli.id} className="border p-3 rounded shadow">
                  <img src={peli.img} alt={peli.titulo} />
                  <h2 className="font-bold">{peli.titulo}</h2>
                  <p>{peli.horario}</p>
                  <p>${peli.precio}</p>

                  <button
                    onClick={() => setPeliculaSeleccionada(peli)}
                    className="bg-green-500 text-white px-3 py-1 mt-2"
                  >
                    Seleccionar
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div>
            <h2 className="text-xl mb-4">
              {peliculaSeleccionada.titulo}
            </h2>

            <button
              onClick={() => {
                setPeliculaSeleccionada(null);
                setAsientoSeleccionado(null);
              }}
              className="bg-gray-500 text-white px-3 py-1 mb-4"
            >
              ← Volver
            </button>

            <div className="grid grid-cols-4 gap-2">
              {sala.asientos.map((asiento) => {
                const esOcupado = asiento.ocupado;
                const esSeleccionado =
                  asientoSeleccionado?.id === asiento.id;

                let color = "bg-green-500";

                if (esOcupado) color = "bg-gray-400";
                if (esSeleccionado) color = "bg-blue-500";

                return (
                  <button
                    key={asiento.id}
                    disabled={esOcupado}
                    onClick={() => {
                      if (!esOcupado) {
                        setAsientoSeleccionado(asiento);
                      }
                    }}
                    className={`${color} text-white p-2`}
                  >
                    {asiento.id} - ${peliculaSeleccionada.precio}
                  </button>
                );
              })}
            </div>

            {asientoSeleccionado && (
              <div className="mt-4 p-3 bg-yellow-100 border">
                Has seleccionado el asiento {asientoSeleccionado.id} para{" "}
                {peliculaSeleccionada.titulo}. Total a pagar: $
                {peliculaSeleccionada.precio}
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-gray-200 text-center p-3">
        © 2026 CinemaTech - Instituto Superior Santa Rosa de Calamuchita
      </footer>

    </div>
  );
}

export default App;
