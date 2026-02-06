import { useState } from "react";
import { RiMenu4Line } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { IoFootballSharp } from "react-icons/io5";
import { CiBasketball } from "react-icons/ci";
import { MdOtherHouses } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dataOpen, setDataOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-xl">
      {/* Top bar with gradient */}
      <div className="relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #00985F 0%, #00b870 100%)'
      }}>
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <IoFootballSharp className="text-white text-xl" />
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight group-hover:tracking-wide transition-all duration-300">
              LiveScore
            </h1>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <img
                src="https://avatars.githubusercontent.com/u/64866296?v=4"
                className="w-8 h-8 rounded-full ring-2 ring-white/30"
                alt="profile"
              />
              <span className="capitalize text-white font-medium">haaruun</span>
            </div>
          </div>

          <button
            className="md:hidden bg-white/10 backdrop-blur-sm p-2 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
            onClick={() => setOpen(!open)}
          >
            {open ? <RxCross2 size={24} className="text-white" /> : <RiMenu4Line size={24} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="hidden md:flex items-center justify-between py-4">
            {/* Sports */}
            <ul className="flex items-center gap-6">
              <li className="group flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300">
                <IoFootballSharp className="text-[#00985F] text-xl group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-gray-700 group-hover:text-[#00985F] transition-colors duration-300">Football</span>
              </li>
              <li className="group flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300">
                <CiBasketball className="text-[#00985F] text-xl group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-gray-700 group-hover:text-[#00985F] transition-colors duration-300">Basketball</span>
              </li>
              <li className="group flex items-center gap-2 cursor-pointer px-4 py-2 rounded-lg hover:bg-emerald-50 transition-all duration-300">
                <MdOtherHouses className="text-[#00985F] text-xl group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-gray-700 group-hover:text-[#00985F] transition-colors duration-300">Others</span>
              </li>
            </ul>

            {/* Data dropdown */}
            <div className="relative">
              <button
                onClick={() => setDataOpen(!dataOpen)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-[#00985F] hover:to-[#00b870] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Data</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${dataOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dataOpen && (
                <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 animate-fade-in-up">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/countres"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Countries
                    </Link>
                    <Link
                      to="/fixtures"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Fixtures
                    </Link>
                    <Link
                      to="/h2h"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      H2H
                    </Link>
                    <Link
                      to="/livescore"
                      className="rounded-xl px-3 py-2.5 bg-gradient-to-r from-red-50 to-red-100 text-red-600 font-bold transition-all duration-300 text-sm hover:shadow-md flex items-center gap-1"
                    >
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                      Livescore
                    </Link>
                    <Link
                      to="/standings"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Standings
                    </Link>
                    <Link
                      to="/topscorers"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Topscorers
                    </Link>
                    <Link
                      to="/teams"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Teams
                    </Link>
                    <Link
                      to="/players"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Players
                    </Link>
                    <Link
                      to="/videos"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Videos
                    </Link>
                    <Link
                      to="/odds"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Odds
                    </Link>
                    <Link
                      to="/probabilities"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Probabilities
                    </Link>
                    <Link
                      to="/liveodds"
                      className="rounded-xl px-3 py-2.5 bg-gradient-to-r from-red-50 to-red-100 text-red-600 font-bold transition-all duration-300 text-sm hover:shadow-md flex items-center gap-1"
                    >
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                      Live Odds
                    </Link>
                    <Link
                      to="/livecomments"
                      className="rounded-xl px-3 py-2.5 bg-gradient-to-r from-red-50 to-red-100 text-red-600 font-bold transition-all duration-300 text-sm hover:shadow-md flex items-center gap-1"
                    >
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                      Live Comments
                    </Link>
                    <Link
                      to="/fullodds"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      Full Odds
                    </Link>
                    <a
                      href="https://allsportsapi.com"
                      target="_blank"
                      className="rounded-xl px-3 py-2.5 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 hover:text-[#00985F] text-gray-700 font-medium transition-all duration-300 text-sm"
                    >
                      API v1
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile menu */}
          {open && (
            <div className="md:hidden py-6 space-y-6 animate-fade-in-up">
              <div className="space-y-3">
                <p className="font-bold text-gray-400 text-xs uppercase tracking-wider">Sports</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-emerald-50 transition-all duration-300 cursor-pointer">
                    <IoFootballSharp className="text-[#00985F] text-xl" />
                    <span className="font-medium text-gray-700">Football</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-emerald-50 transition-all duration-300 cursor-pointer">
                    <CiBasketball className="text-[#00985F] text-xl" />
                    <span className="font-medium text-gray-700">Basketball</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-bold text-gray-400 text-xs uppercase tracking-wider">Data</p>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/countres" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Countries</Link>
                  <Link to="/fixtures" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Fixtures</Link>
                  <Link to="/h2h" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">H2H</Link>
                  <Link to="/livescore" className="text-red-600 font-bold text-sm p-3 rounded-lg bg-red-50 transition-all duration-300">Livescore</Link>
                  <Link to="/standings" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Standings</Link>
                  <Link to="/topscorers" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Topscorers</Link>
                  <Link to="/teams" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Teams</Link>
                  <Link to="/players" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Players</Link>
                  <Link to="/videos" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Videos</Link>
                  <Link to="/odds" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Odds</Link>
                  <Link to="/probabilities" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Probabilities</Link>
                  <Link to="/liveodds" className="text-red-600 font-bold text-sm p-3 rounded-lg bg-red-50 transition-all duration-300">Live Odds</Link>
                  <Link to="/livecomments" className="text-red-600 font-bold text-sm p-3 rounded-lg bg-red-50 transition-all duration-300">Live Comments</Link>
                  <Link to="/fullodds" className="text-gray-700 text-sm font-medium p-3 rounded-lg hover:bg-emerald-50 hover:text-[#00985F] transition-all duration-300">Full Odds</Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
