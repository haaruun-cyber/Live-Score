import axios from "axios";
import React, { useState, useEffect } from "react";

const Players = () => {
  const [players, setPlayers] = useState([]);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getPlayers();
  }, []);

  const getPlayers = async () => {
    try {
    //   const url = `https://apiv2.allsportsapi.com/football/?met=TopScorer&APIkey=${apiKey}&firstTeamId=93&secondTeamId=4973`;
    // const url = `https://apiv2.allsportsapi.com/football/?&met=Topscorers&leagueId=207&APIkey=${apiKey}`;
    const url = `https://apiv2.allsportsapi.com/football/?&met=Players&playerId=103051168&APIkey=${apiKey}`
      const { data } = await axios.get(url);
      // console.log(data);
      if (data.success === 1) {
        setPlayers(data.result); // ✅ Access the H2H array
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 pt-40">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Players
        </h1>

        <div className="space-y-4">
          {players.map((player) => {
            return (

    <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 flex flex-col items-center text-center">
      
      {/* Player Image */}
      <img
        src={player.player_image}
        alt={player.player_name}
        className="w-20 h-20 rounded-full mb-3 object-cover"
      />

      {/* Name & Number */}
      <h3 className="font-bold text-lg">{player.player_name}</h3>
      <p className="text-sm text-gray-500 mb-1">#{player.player_number} • {player.player_type}</p>

      {/* Team */}
      <p className="text-xs text-gray-400 mb-3">{player.team_name}</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 w-full text-sm text-gray-700">
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_match_played}</span>
          <span>Matches</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_goals}</span>
          <span>Goals</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_assists}</span>
          <span>Assists</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_yellow_cards}</span>
          <span>Yellow</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_red_cards}</span>
          <span>Red</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">{player.player_minutes}</span>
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

export default Players;