import axios from "axios";
import React, { useState, useEffect } from "react";

const FullOdds = () => {
  const [markets, setMarkets] = useState({});
  const [loading, setLoading] = useState(true);

  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";
  const matchId = "1486610";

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
        `https://apiv2.allsportsapi.com/football/?met=FullOdds&matchId=${matchId}&APIkey=${apiKey}`
      );

      if (res.data.success === 1 && res.data.result) {
        const dynamicMatchId = Object.keys(res.data.result)[0];
        const matchData = res.data.result[dynamicMatchId];

        setMarkets(matchData || {});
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
          Full Match Odds
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading odds...</p>
        ) : Object.keys(markets).length === 0 ? (
          <p className="text-center text-gray-500">No odds available</p>
        ) : (
          <div className="space-y-8">
            {Object.entries(markets).map(([marketName, selections]) => (
              <div
                key={marketName}
                className="bg-white p-6 rounded-xl shadow border"
              >
                <h2 className="text-xl font-bold mb-6 text-gray-800">
                  {marketName}
                </h2>

                {Object.entries(selections).map(
                  ([selectionName, bookmakers]) => (
                    <div key={selectionName} className="mb-6">
                      <h3 className="font-semibold text-gray-700 mb-3">
                        {selectionName}
                      </h3>

                      {typeof bookmakers === "object" && (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                          {Object.entries(bookmakers).map(
                            ([bookmaker, odd]) => (
                              <div
                                key={bookmaker}
                                className="bg-gray-100 p-3 rounded-lg text-center"
                              >
                                <p className="text-sm font-medium">
                                  {bookmaker}
                                </p>
                                <p className="text-lg font-semibold text-gray-800">
                                  {odd}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )
                )}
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

export default FullOdds;