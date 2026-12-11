const Country = ({ country }) => {
  const { name, flag, capital } = country;
  return (
    <div className="grid grid-cols-3 border border-t-orange-300 mr-10">
      <h3>Name: {name?.common}</h3>
      <img  src={flag} alt="" />
      <h2>Capital: {capital}</h2>
    </div>
  );
};

export default Country;
