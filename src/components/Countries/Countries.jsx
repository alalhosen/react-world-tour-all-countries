import { useEffect, useState } from "react";
import Country from "../Country/Country";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [visitedCountries, setVisitedCountries] = useState([]);

  useEffect(() => {
    fetch("/public/countries.json")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const handleVisitedCountry = (country) => {
    console.log('add this to your visited country')
    console.log(country);
  };

  return (
    <div>
      <h3>Countries: {countries.length}</h3>
      <div className="grid grid-cols-3">
        {countries.map((country) => (
          <Country 
          handleVisitedCountry={handleVisitedCountry}
          country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
