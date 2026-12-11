import React from "react";
import data from "./players.json";
import { useParams } from "react-router";

const PlayerDetails = () => {
  const { playerId } = useParams();

  const category = data.categories.find((cat) =>
    cat.players.some((p) => p.id === Number(playerId)),
  );

  const play = category?.players.find((p) => p.id === Number(playerId));

  if (!play) {
    return <h3>Player Not Found</h3>;
  }

  return (
    <>
      <h2>Player Details</h2>

      <img
        src={play.image}
        alt={play.name}
        width="250"
        style={{ objectFit: "contain" }}
      />

      <h2>{play.name}</h2>

      <p>
        <b>Player ID:</b> {play.id}
      </p>
      <p>
        <b>Category:</b> {category.category}
      </p>
      <p>
        <b>Category ID:</b> {category.id}
      </p>
      <p>
        <b>Team:</b> {play.team}
      </p>
      <p>
        <b>Role:</b> {play.role}
      </p>
      <p>
        <b>Age:</b> {play.age}
      </p>
      <p>
        <b>Price:</b> ₹{play.price}
      </p>
      <p>
        <b>Rating:</b> {play.rating} / 5
      </p>
      <p>
        <b>Description:</b> {play.desc}
      </p>
    </>
  );
};

export default PlayerDetails;
