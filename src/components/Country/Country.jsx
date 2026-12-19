import { useState } from "react";

const Country = ({ country }) => {
  const { name, flag, capital, relation, population } = country;

  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(true);
  };

  return (
    <div className="border border-orange-500 rounded-lg m-12 p-10 my-4">
      <h3>Name: {name?.common}</h3>
      <img src={flag} alt="" />
      <p>Capital: {capital}</p>
      <p>Relation: {relation}</p>
      <p>Population: {population}</p>
      {/* <button className="btn btn-soft btn-primary" onClick={handleVisited}>Visited</button> */}
      <button className="btn btn-soft btn-primary">Primary</button>
      {visited && 'I have visited'}
    </div>
  );
};

export default Country;
