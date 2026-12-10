import React from "react";

const Footer = () => {
  return (
    <div
      style={{
        backgroundColor: "#151523",
        color: "#94A3B8",
        textAlign: "center",
        padding: "25px",
        marginTop: "30px",
        borderTop: "1px solid #22D3EE",
      }}
    >
      <p style={{ fontSize: "16px", margin: 0 }}>
        © 2026{" "}
        <span style={{ color: "#22D3EE", fontWeight: "bold" }}>
          Punam Sonkamble
        </span>{" "}
        | Frontend Developer
      </p>
    </div>
  );
};

export default Footer;
