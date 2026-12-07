// Author: Bryan Crombach
// Purpose: main structure of the application
import { Routes, Route } from "react-router";
import { websiteRoutes } from "./constants";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        {websiteRoutes.map((value, index) => (
          <Route key={index} path={value.path} element={value.element} />
        ))}
      </Routes>
      <Footer />
    </>
  );
};

export default App;
