import axios from "axios";
import React, { useState, useEffect } from "react";

const LiveScore = () => {
  // ✅ result is an ARRAY, not an object
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiKey = "98f69778c5c7a3871a22c4e3f2efcd4d8b79bfb941d0c589f1c92602349d7ac1";

  useEffect(() => {
    livescore();
  }, []);

  //get fixture data
  const livescore = async () => {
    try {
      setLoading(true);
      // const url = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKey}`;
      const url = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKey}`
      const { data } = await axios.get(url);
      // console.log("fixtures",data);
      // ✅ AllSportsAPI format
      if (data.success === 1) {
        setFixtures(data.result);
      }
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
    }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-green-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-6xl mx-auto p-4 pt-24 pb-12">
        {/* Hero Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-white/90 text-sm font-medium tracking-wide uppercase">Live Matches</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            All Live <span className="gradient-text bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Matches</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Real-time football scores and match updates from leagues around the world
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 animate-pulse">
                <div className="h-6 bg-white/10 rounded mb-4"></div>
                <div className="h-16 bg-white/10 rounded mb-4"></div>
                <div className="h-4 bg-white/10 rounded"></div>
              </div>
            ))}
          </div>
        )}

        {/* Matches Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fixtures.slice(0, 20).map((fixture, index) => (
              <div
                key={fixture.event_key}
                className="group bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* League Info */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-lg p-2 flex items-center justify-center">
                      <img
                        src={fixture.league_logo}
                        alt={fixture.league_name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-white/90 font-semibold text-sm">{fixture.league_name}</p>
                      <p className="text-white/50 text-xs">{fixture.league_round}</p>
                    </div>
                  </div>

                  {/* Live Badge */}
                  {fixture.event_live === "1" && (
                    <div className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 px-3 py-1.5 rounded-full shadow-lg shadow-red-500/50">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-white text-xs font-bold uppercase tracking-wide">Live</span>
                    </div>
                  )}
                </div>

                {/* Teams and Score */}
                <div className="space-y-4 mb-6">
                  {/* Home Team */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-white/10 rounded-xl p-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <img
                          src={fixture.home_team_logo}
                          alt={fixture.event_home_team}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-semibold text-white text-lg truncate">
                        {fixture.event_home_team}
                      </span>
                    </div>
                    <div className="text-3xl font-black text-white ml-4 min-w-[3rem] text-center">
                      {fixture.event_final_result ? fixture.event_final_result.split(' - ')[0] : '-'}
                    </div>
                  </div>

                  {/* Away Team */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-white/10 rounded-xl p-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <img
                          src={fixture.away_team_logo}
                          alt={fixture.event_away_team}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-semibold text-white text-lg truncate">
                        {fixture.event_away_team}
                      </span>
                    </div>
                    <div className="text-3xl font-black text-white ml-4 min-w-[3rem] text-center">
                      {fixture.event_final_result ? fixture.event_final_result.split(' - ')[1] : '-'}
                    </div>
                  </div>
                </div>

                {/* Match Details */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-white/50 text-xs mb-1">Date & Time</p>
                    <p className="text-white/90 text-sm font-medium">{fixture.event_date}</p>
                    <p className="text-white/70 text-xs">{fixture.event_time}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3">
                    <p className="text-white/50 text-xs mb-1">Status</p>
                    <p className="text-white/90 text-sm font-medium">{fixture.event_status}</p>
                  </div>
                  {fixture.event_home_formation && fixture.event_away_formation && (
                    <div className="col-span-2 bg-white/5 rounded-lg p-3">
                      <p className="text-white/50 text-xs mb-1">Formation</p>
                      <p className="text-white/90 text-sm font-medium">
                        {fixture.event_home_formation} vs {fixture.event_away_formation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && fixtures.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-white/90 text-xl font-semibold mb-2">No Live Matches</h3>
            <p className="text-white/50">Check back later for live match updates</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <p className="text-white/70 text-sm">Auto-updates every 10 seconds</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveScore;

