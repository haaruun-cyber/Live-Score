import axios from "axios";
import React, { useState, useEffect } from "react";

const Countres = () => {
  // ✅ result is an ARRAY, not an object
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getcountres();
  }, []);

    //get fixture data
  const getcountres = async () => {
      try {
      const url = `https://apiv2.allsportsapi.com/football/?met=Countries&APIkey=${apiKey}`;
      const { data } = await axios.get(url);
    //   console.log("countries",data.result);
        // ✅ AllSportsAPI format
        if (data.success === 1) {
          setCountries(data.result);
          setLoading(false);
        }
      } catch (error) {
        console.error("API error:", error);
        setLoading(false);
      }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00985F] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading countries...</p>
        </div>
      </div>
    );
  } 

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-20">
      <div className="max-w-2xl mx-auto pt-10">

                {/* countries List */}
                <h1 className="text-3xl font-bold text-gray-800 text-center py-8">All Countries</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {countries.map((country) => (
            <div
              key={country.country_key}
              className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="w-12 h-12 flex items-center justify-center mb-2">
                <img
                  src={country.country_logo || "https://via.placeholder.com/48?text=?"}
                  alt={country.country_name}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-sm font-semibold text-gray-800 text-center truncate">
                {country.country_name}
              </h3>

              <span className="text-xs text-gray-500">
                {country.country_iso2 || "—"}
              </span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Auto-updates every 10 seconds</p>
        </div>
      </div>
    </div>
  );
};

export default Countres;
