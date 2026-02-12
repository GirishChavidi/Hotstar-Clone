
import { useEffect, useState } from "react";

const Navbar = ({ search, setSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-shadow" : ""}`}>
    
      <div className="nav-left">
        <h2 className="nav-logo">NETFLY</h2>
      </div>

     
     

     
      <div className="nav-right">
       <input
           className="nav-search"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        

           
          
       </div>
     
    </nav>
  );
};

export default Navbar;


