import { useEffect, useState } from "react";
import Country from "../Country/Country";
import Footer from "../Footer/Footer";
import Navber from "../Navbar/Navbar";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);

  useEffect(() => {
    fetch("/public/countries.json")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const handleVisitedCountry = (country) => {
    console.log("add this to your visited country");
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  const handleVisitedFlags=flag=>{
    const newVisitedFlags=[...visitedFlags,flag]
    setVisitedFlags(newVisitedFlags)
  }

  return (
    <div>
      <Navber></Navber>
      <h3>Countries: {countries.length}</h3>
      {/* visited country */}
      <div>
        <h5>Visited countries: {visitedCountries.length}</h5>
        <ul>
          {visitedCountries.map((country) => (
            <li>{country.name.common}</li>
          ))}
        </ul>
      </div>
      <div>
        {
          visitedFlags.map(flag=> <img src={flag}></img>)
        }
      </div>
      {/* display countries */}
      <div className="grid grid-cols-3">
        {countries.map((country) => (
          <Country
            handleVisitedCountry={handleVisitedCountry}
            handleVisitedFlags={handleVisitedFlags}
            country={country}
          ></Country>
        ))}
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Countries;
