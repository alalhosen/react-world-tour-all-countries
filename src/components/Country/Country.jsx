const Country = ({ country }) => {
  const { name, flag, capital, relation, population } = country;
  return (
    <div className="border border-orange-500 rounded-lg m-12 p-10 my-4">
      <h3>Name: {name?.common}</h3>
      <img  src={flag} alt="" />
      <h2>Capital: {capital}</h2>
      <h2>Relation: {relation}</h2>
      <h2>Population: {population}</h2>
    </div>
  );
};

export default Country;
