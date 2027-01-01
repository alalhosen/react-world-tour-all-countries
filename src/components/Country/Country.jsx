import { useState } from "react";

const Country = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
  const { name, flag, capital, religion, population } = country;

  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
  };

  // console.log(handleVisitedCountry)

  return (
    <div className="border border-orange-500 rounded-lg m-4 p-4">
      <div className={`country ${visited ? "bg-blue-200" : "non-visited"}`}>
        <div className="space-y-2">
          <h3 className="font-semibold text-2xl" style={{ color: visited ? "purple" : "black" }}>
            {name?.common}
          </h3>
          <img src={flag} alt="" />
          <p>Capital: {capital}</p>
          <p>Relation: {religion}</p>
          <p>Population: {population}</p>
          <button
            className="bg-gray-300 p-2 rounded"
            onClick={() => handleVisitedCountry(country)}
          >
            Mark VIsited
          </button>
          <br />
          <button
            className="bg-red-200 p-2 rounded"
            onClick={() => handleVisitedFlags(country.flag.png)}
          >
            Add Flag
          </button>
          <br />
          <div className="flex">
            <button
              className="btn btn-primary bg-blue-400 h-6 p-2"
              onClick={handleVisited}
            >
              {visited ? "Visited" : "Going"}
            </button>
            {visited ? " I have visited" : " I want to visit"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Country;
