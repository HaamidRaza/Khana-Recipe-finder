import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home/home";
import Favourites from "./pages/favourites/favourites";
import Details from "./pages/details/details";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import { GlobalContext } from "./context/context";
import PageTransition from "./components/PageTransition";
import ToastContainer from "./components/ToastNotifications";
const App = () => {
  const { toasts, removeToast } = useContext(GlobalContext);
  return (
    <div>
      <div className="transition-colors duration-500 min-h-screen p-6 bg-white text-gray-600 text-lg dark:bg-black dark:text-white">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <PageTransition>
                {" "}
                <Home />
              </PageTransition>
            }
          />
          <Route
            path="/favourites"
            element={
              <PageTransition>
                {" "}
                <Favourites />{" "}
              </PageTransition>
            }
          />
          <Route
            path="/recipe-list/:id"
            element={
              <PageTransition>
                <Details />
              </PageTransition>
            }
          />
        </Routes>
        <Footer />
        <ScrollToTop />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </div>
  );
};

export default App;
