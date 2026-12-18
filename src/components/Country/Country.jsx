const Country = ({ country }) => {
  const { name, flag, capital, relation, population } = country;
  return (
    <div className="border border-orange-500 rounded-lg m-12 p-10 my-4">
      <h3>Name: {name?.common}</h3>
      <img  src={flag} alt="" />
      <p>Capital: {capital}</p>
      <p>Relation: {relation}</p>
      <p>Population: {population}</p>
      <button>Visited</button>
    </div>
  );
};

export default Country;
