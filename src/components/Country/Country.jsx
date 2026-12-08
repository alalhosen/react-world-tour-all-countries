const Country = ({ country }) => {
  const { name, flag } = country;
  return (
    <div>
      <h3>Name: {name?.common}</h3>
      <img  src={flag} alt="" />
    </div>
  );
};

export default Country;
