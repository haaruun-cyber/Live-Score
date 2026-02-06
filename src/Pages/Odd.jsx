import axios from "axios";
import React, { useState, useEffect } from "react";

const Odds = () => {
  const [odds, setOdds] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";
  const matchId = "86392";

  useEffect(() => {
    fetchOdds();

    const interval = setInterval(() => {
      fetchOdds();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchOdds = async () => {
    try {
      const res = await axios.get(
        `https://apiv2.allsportsapi.com/football/?&met=Odds&matchId=${matchId}&APIkey=${apiKey}`
      );

      if (res.data.success === 1 && res.data.result) {
        const dynamicMatchId = Object.keys(res.data.result)[0];
        setOdds(res.data.result[dynamicMatchId] || []);
      }

      setLoading(false);
    } catch (err) {
      console.error("API error:", err);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 pt-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center pt-8">
          Match Odds
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading odds...</p>
        ) : odds.length === 0 ? (
          <p className="text-center text-gray-500">No odds available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {odds.map((bookmaker, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow border"
              >
                <h2 className="text-xl font-bold mb-4 text-gray-800">
                  {bookmaker.odd_bookmakers || "Unknown Bookmaker"}
                </h2>

                <div className="space-y-2">
                  {Object.entries(bookmaker)
                    .filter(([key, value]) => value !== null && key !== "odd_bookmakers" && key !== "match_id")
                    .map(([key, value]) => (
                      <div key={key} className="flex justify-between bg-gray-100 p-2 rounded">
                        <span className="font-medium text-gray-700">{key}</span>
                        <span className="font-semibold text-gray-900">{value}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-sm text-gray-400 mt-10">
          Auto refresh every 10 seconds
        </p>
      </div>
    </div>
  );
};

export default Odds;