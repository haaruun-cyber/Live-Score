import axios from "axios";
import React, { useState, useEffect } from "react";

const Fixtures = () => {
  // ✅ result is an ARRAY, not an object
  const [fixtures, setFixtures] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getFixtures();  
  }, []);

  //get fixture data
  const getFixtures = async () => {
      try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKey}`;
    const url = `https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=${apiKey}&from=2021-05-18&to=2021-05-18`;
      const { data } = await axios.get(url);
      // console.log("fixtures",data);
        // ✅ AllSportsAPI format
        if (data.success === 1) {
          setFixtures(data.result);
        }
      } catch (error) {
        console.error("API error:", error);
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-20">
      <div className="max-w-2xl mx-auto pt-10">

        {/* Matches List */}
        <h1 className="text-3xl font-bold text-gray-800 text-center pb-8">All Matches</h1>
        <div className="space-y-4">
          {fixtures.map(match => {
            // ✅ AllSportsAPI live logic
            const isLive = match.event_live === "1";

            return (
              <div
                key={match.event_key}
                className="bg-white rounded-lg shadow p-4 border border-gray-200"
              >
                {/* League */}
                <div className="mb-3 flex items-center gap-2">
                  <img
                    src={match.league_logo}
                    alt={match.league_name}
                    className="w-5 h-5"
                  />
                  <span className="text-sm text-gray-500 font-medium">
                    {match.league_name}
                  </span>
                </div>

                {/* Teams and Score */}
                <div className="flex items-center justify-between">

                  {/* Home Team */}
                  <div className="flex-1">
                    <div className="text-right flex items-center justify-end space-x-2">
                      <p className="font-medium text-gray-800 truncate">
                        {match.event_home_team}
                      </p>
                      <img
                        src={match.home_team_logo}
                        alt={match.event_home_team}
                        className="w-6 h-6"
                      />
                    </div>
                  </div>

                  {/* Score */}
                  <div className="mx-4 flex items-center space-x-3">
                    <span className="text-2xl font-bold text-gray-900">
                      {match.event_final_result?.split(" - ")[0]}
                    </span>

                    <div className="flex flex-col items-center">
                      <span className="text-lg text-gray-400">-</span>
                      {isLive && (
                        <span className="text-xs text-red-600 font-bold animate-pulse">
                          LIVE
                        </span>
                      )}
                    </div>

                    <span className="text-2xl font-bold text-gray-900">
                      {match.event_final_result?.split(" - ")[1]}
                    </span>
                  </div>

                  {/* Away Team */}
                  <div className="flex-1">
                    <div className="text-left flex items-center space-x-2">
                      <img
                        src={match.away_team_logo}
                        alt={match.event_away_team}
                        className="w-6 h-6"
                      />
                      <p className="font-medium text-gray-800 truncate">
                        {match.event_away_team}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status & Time */}
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                  <div>
                    {isLive ? (
                      <div className="flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></span>
                        <span className="text-sm text-gray-600">
                          Live
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-500">
                        Finished
                      </span>
                    )}
                  </div>

                  <span className="text-sm font-medium text-gray-700">
                    {isLive ? `${match.event_status}'` : "FT"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Auto-updates every 10 seconds</p>
        </div>
      </div>
    </div>
  );
};

export default Fixtures;
