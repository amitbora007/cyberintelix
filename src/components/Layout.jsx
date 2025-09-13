import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CyberGrid from "./CyberGrid";
import "../styles/cyber.css";

const Layout = ({ children }) => {
  return (
    <>
      <CyberGrid />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
