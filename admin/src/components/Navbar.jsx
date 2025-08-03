import React from "react";
import { assets } from "../../admin_assets/assets"; // Corrected path

const Navbar = () => {
  return (
    <div>
      <img src={assets.logo} alt="Admin Logo" />
      <button>Logout</button>
    </div>
  );
};

export default Navbar;
