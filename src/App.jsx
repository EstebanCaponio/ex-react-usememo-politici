import { useEffect, useState } from "react"

function App() {

  const [politicians, setPoliticians] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3333/politicians')
      .then(res => res.json())
      .then(data => setPoliticians(data))
      .catch(e => console.log(e));
  }, [])

  console.log(politicians)

  return (
    <>
      <h1>Politicians List</h1>

      <div class="politicians-container">
        {politicians.map(p => (
          <div key={p.id} class="politician-card">
            <div class="card-image-wrapper">
              <img src={p.image} alt={p.name} class="politician-image" />
            </div>
            <div class="card-content">
              <h3 class="politician-name">{p.name}</h3>
              <h5 class="politician-position">{p.position}</h5>
              <p class="politician-biography">{p.biography}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
