import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen pt-40">

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-[#09B170] to-[#09B170] text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Live Sports Data, Real-Time.
        </h1>
        <p className="text-lg max-w-2xl mx-auto opacity-90">
          Track fixtures, standings, top scorers, live odds and match stats —
          all in one powerful platform.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/fixtures"
            className="bg-white text-green-600 font-semibold px-6 py-3 rounded-xl shadow-md hover:scale-105 transition"
          >
            View Fixtures
          </Link>
          <Link
            to="/livescore"
            className="bg-[#09B170] px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
          >
            Live Now
          </Link>
        </div>
      </section>

      {/* QUICK ACCESS GRID */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          Explore LiveScore Data
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">

          {[
            { name: "Countries", path: "/countries" },
            { name: "Fixtures", path: "/fixtures" },
            { name: "Standings", path: "/standings" },
            { name: "Top Scorers", path: "/topscorers" },
            { name: "Teams", path: "/teams" },
            { name: "Live Odds", path: "/liveodds" },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-lg hover:-translate-y-2 transition duration-300 group"
            >
              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-green-600 transition">
                {item.name}
              </h3>
              <p className="text-gray-500 mt-2 text-sm">
                View detailed {item.name.toLowerCase()} data and statistics.
              </p>
            </Link>
          ))}

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center px-6">
          
          <div>
            <h3 className="text-4xl font-bold text-[#09B170]">150+</h3>
            <p className="text-gray-600 mt-2">Leagues Covered</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#09B170]">10K+</h3>
            <p className="text-gray-600 mt-2">Matches Tracked</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#09B170]">Live</h3>
            <p className="text-gray-600 mt-2">Real-Time Updates</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#09B170] text-white text-center py-6 mt-10">
        <p className="opacity-90">
          © {new Date().getFullYear()} LiveScore — All sports data in one place.
        </p>
      </footer>

    </div>
  );
};

export default Home;