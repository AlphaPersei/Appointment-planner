
import React from "react";
import {Tile} from "../tile/Tile";

export const TileList = ({tiles}) => {
  return (
    <div>
     {tiles.map((tile, index) => (
        <Tile
          key={index}
         // Contacts objects look like:
         //{ name, phone, email }
         //Appointments objects look like:
        //{ title, contact, date, time }

          //This line handles both:
          name={tile.name || tile.title}


          description={Object.values(tile)}
          //this line lets the Tile component decide how to display values:
        />
      ))}
    </div>
  );
};
/*export const TileList = (props) => {
  // Extract array of data from props
  const { tiles } = props;

  return (
    <div>
      {tiles.map((tile, index) => {
        // Destructure name and collect the rest as description
        const { name, ...description } = tile;

        return (
          <Tile
            key={index}
            name={name}
            description={description}
          />
        );
      })}
    </div>
  );
};*/