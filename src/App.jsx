import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import MovieSearch from "./components/MovieSearch";
import Profile from "./components/Profile";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";


function App() {
  return (

    <BrowserRouter>
      <Navbar />
<Routes>
<Route path="/" element={<MovieList />} />
<Route path="/search" element={<MovieSearch />} />
<Route path="/profile" element={<Profile />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;