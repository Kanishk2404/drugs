import React from "react";

function MentorCard({ mentor, onClick }) {
  return (
    <div
      onClick={() => onClick(mentor)}
      style={{
        width: "140px",
        height: "180px",
        border: "2px solid #d1d5db",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        background: "none",
        boxShadow: "none",
        padding: 0,
        margin: 0,
        borderRadius: "0", // force rectangle
        overflow: "visible", // allow rectangle
      }}
    >
      <img
        src={mentor.image}
        alt={mentor.name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          borderRadius: "0", // force rectangle
        }}
      />
    </div>
  );
}

export default MentorCard;
