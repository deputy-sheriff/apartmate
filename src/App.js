import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import With from './Frontend/WithNav';
import LandingPage from './Frontend/LandingPage';
import Footer  from './Frontend/Footer';
import Searchpage from './Frontend/Pages/Searchpage';
import Roomdetails from './Frontend/Pages/Roomdetails';
import Roommate from './Frontend/Pages/Roommate';
import WithSidebar from './Frontend/Agent/withside';
import AgentDashboard from './Frontend/Agent/Agent_dashboard';
import AgentListing from './Frontend/Agent/Agent_listing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<With />}>
          <Route path="LandingPage" element={<LandingPage />} />
          <Route path="Searchpage" element={<Searchpage />} />
          <Route path="Roomdetails" element={<Roomdetails />} />
          <Route path="Roommate" element={<Roommate />} />
        </Route>
        <Route path="/agent" element={<WithSidebar />}>
          <Route path="dashboard" element={<AgentDashboard />} />
          <Route path="listing" element={<AgentListing />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
    
  );
}



export default App;
