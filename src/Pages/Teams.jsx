import axios from "axios";
import React, { useState, useEffect } from "react";

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getTeams();
  }, []);

  const getTeams = async () => {
    try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=TopScorer&APIkey=${apiKey}&firstTeamId=93&secondTeamId=4973`;
    // const url = `https://apiv2.allsportsapi.com/football/?&met=Topscorers&leagueId=207&APIkey=${apiKey}`;
    // const url = `https://apiv2.allsportsapi.com/football/?&met=Players&playerId=103051168&APIkey=${apiKey}`
    const url = `https://apiv2.allsportsapi.com/football/?&met=Teams&teamId=96&APIkey=${apiKey}`;
      const { data } = await axios.get(url);
      // console.log(data);
      if (data.success === 1) {
        setTeams(data.result); // ✅ Access the H2H array
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-40">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Teams
        </h1>

       <div className="space-y-4">
  {teams.map((team) => (
    <div key={team.team_key}>
      {/* Optional: Team Header */}
      <div className="flex items-center space-x-2 mb-4">
        <img src={team.team_logo} alt={team.team_name} className="w-10 h-10" />
        <h2 className="font-bold text-xl">{team.team_name}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {team.players.map((player) => (
          <div
            key={player.player_key}
            className="bg-white rounded-xl shadow-md border border-gray-100 p-4 flex flex-col items-center text-center"
          >
            {/* Player Image */}
            <img
              src={player.player_image}
              alt={player.player_name}
              className="w-20 h-20 rounded-full mb-3 object-cover"
            />

            {/* Name & Number */}
            <h3 className="font-bold text-lg">{player.player_name}</h3>
            <p className="text-sm text-gray-500 mb-1">
              {player.player_number && `#${player.player_number}`} • {player.player_type}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 w-full text-sm text-gray-700">
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_match_played || 0}</span>
                <span>Matches</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_goals || 0}</span>
                <span>Goals</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_assists || 0}</span>
                <span>Assists</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_yellow_cards || 0}</span>
                <span>Yellow</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_red_cards || 0}</span>
                <span>Red</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">{player.player_minutes || 0}</span>
                <span>Minutes</span>
              </div>
            </div>

            {/* Badges */}
            {player.player_injured === "Yes" && (
              <span className="mt-3 text-xs text-red-600 font-semibold">Injured</span>
            )}
            {player.player_is_captain && (
              <span className="mt-1 text-xs text-green-600 font-semibold">Captain</span>
            )}
          </div>
        ))}
      </div>
    </div>
  ))}
</div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          Auto-updates every 10 seconds
        </div>
      </div>
    </div>
  );
};

export default Teams;