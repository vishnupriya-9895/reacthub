import { Route, Routes } from "react-router-dom";
import About from "./About";
import "./App.css";

import Footer from "./Footer";
import Header from "./Header";
import Home from "./Home";

import History from "./History";
import Tutorial from "./Tutorial";

const App = () => {
  return (
    <>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/History' element={<History/>}/>
        <Route path='/Tutorial' element={<Tutorial/>} />
      </Routes>
       <Footer/>
    </>

  );
};

export default App;
