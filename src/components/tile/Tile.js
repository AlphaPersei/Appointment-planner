import React from "react";

export const Tile = (props) => {
  // Extract data from props
  const { name, description } = props;

  return (
    <div className="tile-container">
      <p classname="tile-title">{name}</p>
      {Object.values(description).map((value, index) => (
        <p className="tile" key={index}>
          {value}
        </p>
      ))}

    </div>
  );
};
