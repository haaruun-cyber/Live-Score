import axios from "axios";
import React, { useState, useEffect } from "react";

const H2H = () => {
  const [h2h, setH2H] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getH2H();
  }, []);

  const getH2H = async () => {
    try {
      const url = `https://apiv2.allsportsapi.com/football/?met=H2H&APIkey=${apiKey}&firstTeamId=93&secondTeamId=4973`;
      const { data } = await axios.get(url);
      if (data.success === 1) {
        setH2H(data.result.H2H); // ✅ Access the H2H array
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-40">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Head-to-Head Matches
        </h1>

        <div className="space-y-4">
          {h2h.map((match) => {
            const isLive = match.event_live === "1";
            const [homeScore, awayScore] = match.event_final_result
              ? match.event_final_result.split(" - ")
              : ["-", "-"];

            return (
              <div
                key={match.event_key}
                className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
              >
                {/* League Info */}
                <div className="flex items-center gap-2 mb-3">
                  {match.league_logo && (
                    <img
                      src={match.league_logo}
                      alt={match.league_name}
                      className="w-5 h-5"
                    />
                  )}
                  <span className="text-sm text-gray-500 font-medium">
                    {match.league_name} - {match.league_round}
                  </span>
                </div>

                {/* Teams and Score */}
                <div className="flex items-center justify-between">
                  {/* Home Team */}
                  <div className="flex-1 flex items-center justify-end space-x-2">
                    <p className="font-medium text-gray-800 truncate">
                      {match.event_home_team}
                    </p>
                    {match.home_team_logo && (
                      <img
                        src={match.home_team_logo}
                        alt={match.event_home_team}
                        className="w-6 h-6"
                      />
                    )}
                  </div>

                  {/* Score */}
                  <div className="mx-4 flex flex-col items-center">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-gray-900">
                        {homeScore}
                      </span>
                      
                      <span className="text-2xl font-bold text-gray-900">
                        {awayScore}
                      </span>
                    </div>
                    {isLive && (
                      <span className="text-xs text-red-600 font-bold animate-pulse">
                        LIVE
                      </span>
                    )}
                  </div>

                  {/* Away Team */}
                  <div className="flex-1 flex items-center space-x-2">
                    {match.away_team_logo && (
                      <img
                        src={match.away_team_logo}
                        alt={match.event_away_team}
                        className="w-6 h-6"
                      />
                    )}
                    <p className="font-medium text-gray-800 truncate">
                      {match.event_away_team}
                    </p>
                  </div>
                </div>

                {/* Status & Time */}
                <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center text-sm text-gray-600">
                  <span>
                    {isLive ? "Live" : match.event_status}
                  </span>
                  <span>{match.event_time}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          Auto-updates every 10 seconds
        </div>
      </div>
    </div>
  );
};

export default H2H;