import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#F2F0EF] text-black py-4 text-center">
      <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
