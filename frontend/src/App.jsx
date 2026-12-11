
import {  Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/Home";
import MovieDetailsPage from "./pages/MovieDetails";



function App() {
  return (
    <>
    

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* Dynamic Movie Details Route */}
        <Route
          path="/movies/:id"
          element={<MovieDetailsPage />}
        />
      </Routes>
      

      <Footer />

    </>

    
  );
}

export default App;
