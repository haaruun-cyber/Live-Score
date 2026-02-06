import axios from "axios";
import React, { useState, useEffect } from "react";

const Liveodds = () => {
  const [liveodds, setLiveodds] = useState({});
  const [loading, setLoading] = useState(true);

  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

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
        `https://apiv2.allsportsapi.com/football/?met=OddsLive&APIkey=${apiKey}`
      );
    //   console.log("odds", res.data.result);

      if (res.data.success === 1 && res.data.result) {
        // Store the full object with all match IDs
        setLiveodds(res.data.result);
      } else {
        setLiveodds({});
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
          Live Odds
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading odds...</p>
        ) : Object.keys(liveodds).length === 0 ? (
          <p className="text-center text-gray-500">No odds available</p>
        ) : (
          <div className="grid gap-6">
  {Object.entries(liveodds).map(([matchId, oddsArray]) => (
    <div
      key={matchId}
      className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
    >
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Match ID: {matchId} <span className="text-gray-500 text-sm">({oddsArray.length} odds)</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {oddsArray.map((item, index) => (
          <div
            key={index}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <p className="font-semibold text-gray-700">{item.odd_name}</p>
            <p className="text-gray-600">
              Type: <span className="font-medium">{item.odd_type}</span>
            </p>
            <p className="text-gray-600">
              Value: <span className="font-medium">{item.odd_value}</span>
            </p>

            {item.odd_participant_handicap && (
              <span className="inline-block mt-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                Handicap: {item.odd_participant_handicap}
              </span>
            )}

            <span
              className={`inline-block mt-2 text-xs font-semibold px-2 py-1 rounded-full ${
                item.is_odd_suspended === "1"
                  ? "bg-red-100 text-red-700"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {item.is_odd_suspended === "1" ? "Suspended" : "Active"}
            </span>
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

export default Liveodds;