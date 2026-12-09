const Country = ({ country }) => {
  const { name, flag, capital } = country;
  return (
    <div>
      <h3>Name: {name?.common}</h3>
      <img  src={flag} alt="" />
      <h2>Capital: {capital}</h2>
    </div>
  );
};

export default Country;
