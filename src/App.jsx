import React from 'react';
import Header from './Component/Header';
import LiveScore from './Pages/LiveScore';
import Refresh from './Component/Refresh';
import { Routes, Route } from 'react-router-dom';
import Countres from './Pages/Countres';
import Fixtures from './Pages/Fixtures';
import H2H from './Pages/H2H';
import Topscorer from './Pages/Topscorer';
import Players from './Pages/Players';
import Livescore from './Pages/LiveScore';
import Videos from './Pages/Videos';
import Standing from './Pages/Standing';
import Teams from './Pages/Teams';
import Odds from './Pages/Odd';
import Probabilities from './Pages/Probabilities';
import Liveodds from './Pages/Liveodds';
import LiveComments from './Pages/LiveComments';
import Fullodds from './Pages/Fullodds';
import Home from './Pages/Home';

function App() {
  return (
    <div className="min-h-screen" style={{
      background: 'linear-gradient(to bottom, #f8fafc 0%, #f1f5f9 100%)'
    }}>
      <Header />
      <Refresh />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countres" element={<Countres />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/h2h" element={<H2H />} />
        <Route path="/topscorers" element={<Topscorer />} />
        <Route path="/players" element={<Players />} />
        <Route path="/livescore" element={<Livescore />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/standings" element={<Standing />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/odds" element={<Odds />} />
        <Route path="/probabilities" element={<Probabilities />} />
        <Route path="/liveodds" element={<Liveodds />} />
        <Route path="/livecomments" element={<LiveComments />} />
        <Route path="/fullodds" element={<Fullodds />} />
      </Routes>
    </div>
  );
}

export default App;
