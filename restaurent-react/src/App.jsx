import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specials from "./components/Specials";
import Footer from "./components/Footer";
import About from "./components/about";
function App(){
  const [cart, setCart] = useState([]);
  return(
    <div>
      <Navbar cart={cart} />
      <Hero />
      <Specials cart={cart} setCart={setCart}/>
      <About />
      <Footer />
           
    </div>
  );
}
export default App