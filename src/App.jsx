import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./home";
import Djs from "./components/Djs";
import DjLists from "./pages/djlists";
import Services from "./components/service";
import Bookings from "./components/booking";
import GetInTouch from "./components/getintouch";
import GetQuotes from "./pages/getquotes";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <Services />
              <Djs/>
              <Bookings />
              <GetInTouch />
            </>
          }
        />
        <Route path="/djlists" element={<DjLists />} />
        <Route path="/getintouch" element={<GetInTouch />} />
        <Route path="/getquotes" element={<GetQuotes />} />
      </Routes>
    </>
  );
}

export default App;
