import axios from "axios";
import React, { useState, useEffect } from "react";

const Standing = () => {
  const [standings, setStandings] = useState(null);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    getStanding();
    const interval = setInterval(getStanding, 10000); // Auto-update every 10s
    return () => clearInterval(interval);
  }, []);

  const getStanding = async () => {
    try {
      const url = `https://apiv2.allsportsapi.com/football/?&met=Standings&leagueId=207&APIkey=${apiKey}`;
      const { data } = await axios.get(url);
      if (data.success === 1) setStandings(data.result);
    } catch (error) {
      console.error("API error:", error);
    }
  };

  if (!standings) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <span className="text-gray-500 text-lg animate-pulse">Loading standings...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
          League Standings
        </h1>

        {/* Total Standings */}
        <StandingsTable title="Total Standings" data={standings.total} accent="blue" />
        {/* Home Standings */}
        <StandingsTable title="Home Standings" data={standings.home} accent="green" />
        {/* Away Standings */}
        <StandingsTable title="Away Standings" data={standings.away} accent="purple" />

        <div className="mt-8 text-center text-gray-500 text-sm">
          Auto-updates every 10 seconds
        </div>
      </div>
    </div>
  );
};

// Reusable Table with improved design
const StandingsTable = ({ title, data, accent }) => (
  <div className="bg-white rounded-2xl shadow-lg overflow-x-auto">
    <h2 className={`text-2xl font-semibold p-6 text-${accent}-700 border-b border-gray-200`}>
      {title}
    </h2>
    <table className="min-w-full text-left text-sm">
      <thead className="bg-gray-100 text-gray-700 uppercase tracking-wide">
        <tr>
          <th className="px-6 py-3">#</th>
          <th className="px-6 py-3">Team</th>
          <th className="px-4 py-3">P</th>
          <th className="px-4 py-3">W</th>
          <th className="px-4 py-3">D</th>
          <th className="px-4 py-3">L</th>
          <th className="px-4 py-3">F</th>
          <th className="px-4 py-3">A</th>
          <th className="px-4 py-3">GD</th>
          <th className="px-4 py-3">PTS</th>
        </tr>
      </thead>
      <tbody>
        {data.map((team, index) => (
          <tr
            key={index}
            className="hover:bg-gray-50 transition-colors border-b border-gray-100"
          >
            <td className="px-6 py-3 font-semibold">{team.standing_place}</td>
            <td className="px-6 py-3 flex items-center space-x-3">
              {/* Optional: Add team logo if available */}
              {team.standing_team_logo && (
                <img
                  src={team.standing_team_logo}
                  alt={team.standing_team}
                  className="w-6 h-6 object-contain rounded-full"
                />
              )}
              <span>{team.standing_team}</span>
              {team.standing_place_type && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                  {team.standing_place_type}
                </span>
              )}
            </td>
            <td className="px-4 py-3">{team.standing_P}</td>
            <td className="px-4 py-3">{team.standing_W}</td>
            <td className="px-4 py-3">{team.standing_D}</td>
            <td className="px-4 py-3">{team.standing_L}</td>
            <td className="px-4 py-3">{team.standing_F}</td>
            <td className="px-4 py-3">{team.standing_A}</td>
            <td className="px-4 py-3">{team.standing_GD}</td>
            <td className="px-4 py-3 font-semibold">{team.standing_PTS}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Standing;