import React, { useEffect, useMemo, useState } from "react"

const PoliticianCard = React.memo(({ name, image, position, biography }) => {
  console.log('card')
  return (
    <div className="politician-card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="politician-image" />
      </div>
      <div className="card-content">
        <h3 className="politician-name">{name}</h3>
        <h5 className="politician-position">{position}</h5>
        <p className="politician-biography">{biography}</p>
      </div>
    </div>
  )
});

function App() {

  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('http://localhost:3333/politicians')
      .then(res => res.json())
      .then(data => setPoliticians(data))
      .catch(e => console.log(e));
  }, [])

  const filterPolitics = useMemo(() => {
    return politicians.filter(politician => {
      const isName = politician.name.toLowerCase().includes(search.toLocaleLowerCase());
      const isBio = politician.biography.toLowerCase().includes(search.toLocaleLowerCase());
      return isName || isBio;
    })
  }, [politicians, search]);

  return (
    <>
      <h1>Politicians List</h1>

      <input
        type="text"
        placeholder="cerca per nome o biografia"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />


      <div className="politicians-container">
        {filterPolitics.map(p => (
          <PoliticianCard key={p.id} {...p} />
        ))}
      </div>
    </>
  )
}

export default App
