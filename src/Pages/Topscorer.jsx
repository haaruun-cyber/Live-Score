import axios from "axios";
import React, { useState, useEffect } from "react";

const Topscorer = () => {
  const [topscorer, setTopscorer] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getTopscorer();
  }, []);

  const getTopscorer = async () => {
    try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=TopScorer&APIkey=${apiKey}&firstTeamId=93&secondTeamId=4973`;
    const url = `https://apiv2.allsportsapi.com/football/?&met=Topscorers&leagueId=207&APIkey=${apiKey}`;
      const { data } = await axios.get(url);
    //   console.log(data);
      if (data.success === 1) {
        setTopscorer(data.result); // ✅ Access the H2H array
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-40">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Top Scorer
        </h1>

        <div className="space-y-4">
          {topscorer.map((scorer) => {
            return (
              <div
                key={scorer.event_key}
                className="bg-white shadow-md rounded-lg p-4 border border-gray-200"
              >
                {/* top scorer Info */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-gray-500 font-medium">
                    {scorer.team_name} - {scorer.team_key}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                      <h2>{scorer.player_place}.</h2>
                      <h1>{scorer.player_name}</h1>
                  </div>
                  <p className="bg-blue-600 text-white px-3 py-1 rounded-full font-semibold">{scorer.goals}</p>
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

export default Topscorer;