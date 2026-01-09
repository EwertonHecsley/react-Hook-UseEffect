import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPage = (url) => {
    setLoading(true);
    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then((newData) => {
        setData(newData);
        setError(null);
      })
      .catch((err) => {
        console.error("Erro ao buscar dados:", err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPage("https://rickandmortyapi.com/api/character");
  }, []);

  const handleNextPage = () => {
    if (data && data.info && data.info.next) {
      fetchPage(data.info.next);
    }
  };

  const handlePreviousPage = () => {
    if (data && data.info && data.info.prev) {
      fetchPage(data.info.prev);
    }
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>Ocorreu um erro: {error}</p>;

  return (
    <>
      <h1 style={{
        fontFamily: 'Arial',
        textAlign: 'center',
        marginBottom: '20px'
      }}>Lista de Personagens</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
        }}
      >
        {data &&
          data.results.map((element) => (
            <div key={element.id}
              style={
                {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #ccc',
                  padding: '10px',
                  borderRadius: '8px',
                  fontFamily: 'Arial'
                }
              }
            >
              <h2>{element.name}</h2>
              <img src={element.image} alt={element.name} />
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                minWidth: '85%'
              }}>
                <p><span style={{ fontWeight: 'bold' }}>Status:</span> {element.status}</p>
                <p><span style={{ fontWeight: 'bold' }}>Espécie:</span> {element.species}</p>
              </div>
            </div>
          ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          textAlign: "center",
          padding: "10px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        {data && data.info && data.info.prev && (
          <button onClick={handlePreviousPage}
            style={{
              width: '150px',
              height: '40px',
              cursor: 'pointer'
            }}>Anterior</button>
        )}
        {data && data.info && data.info.next && (
          <button onClick={handleNextPage}
            style={{
              width: '150px',
              height: '40px',
              cursor: 'pointer'
            }}>Próximo</button>
        )}
      </div>
    </>
  );
}

export default App;
