import axios from "axios";
import React, { useState, useEffect } from "react";

const Probabilities = () => {
  const [probabilities, setProbabilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiKey = "YOUR_API_KEY";

  useEffect(() => {
    getProbabilities();
  }, []);

  const getProbabilities = async () => {
    try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=Probabilities&matchId=86392&APIkey=${apiKey}`;
    const url = `https://apiv2.allsportsapi.com/football/?met=Probabilities&matchId=86392&APIkey=98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1`;
      const { data } = await axios.get(url);
      // console.log("data",data);

      if (data.success === 1) {
        setProbabilities(data.result);
      }
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setLoading(false);
    }
  };

  const ProgressBar = ({ value, color }) => (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className={`h-2 rounded-full ${color}`}
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-14 w-14 border-4 border-gray-200 border-t-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Fetching match probabilities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 pt-[120px]">
          <h1 className="text-4xl font-extrabold text-gray-800">
            ⚽ Match Probabilities
          </h1>
          <p className="text-gray-500 mt-2">
            Real-time win & goal predictions
          </p>
        </div>

        {/* Empty State */}
        {probabilities.length === 0 && (
          <div className="text-center text-gray-500">
            No probability data available.
          </div>
        )}

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {probabilities.map((match) => (
            <div
              key={match.event_key}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-100"
            >
              {/* Teams */}
              <h2 className="text-lg font-bold text-gray-800 mb-1">
                {match.event_home_team} vs {match.event_away_team}
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                {match.country_name} • {match.league_name}
              </p>

              {/* Probabilities */}
              <div className="space-y-4">

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>🏠 Home Win</span>
                    <span>{match.event_HW}%</span>
                  </div>
                  <ProgressBar value={match.event_HW} color="bg-green-500" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>🤝 Draw</span>
                    <span>{match.event_D}%</span>
                  </div>
                  <ProgressBar value={match.event_D} color="bg-yellow-500" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>✈️ Away Win</span>
                    <span>{match.event_AW}%</span>
                  </div>
                  <ProgressBar value={match.event_AW} color="bg-blue-500" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>⚽ Over 2.5</span>
                    <span>{match.event_O}%</span>
                  </div>
                  <ProgressBar value={match.event_O} color="bg-purple-500" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>🛑 Under 2.5</span>
                    <span>{match.event_U}%</span>
                  </div>
                  <ProgressBar value={match.event_U} color="bg-red-500" />
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-gray-400 text-sm">
          Updates automatically • Powered by AllSportsAPI
        </div>
      </div>
    </div>
  );
};

export default Probabilities;