import React, { useMemo } from "react";
import { useParams } from "react-router";
import data from "./players.json";
const PlayerProfile = () => {
  const { id } = useParams();
  // operation= find the player based on id,whenever id value changes
  const { avatarUrl, name, age, city, gender, role } = useMemo(() => {
    return data?.find((p) => p.id == id);
  }, [id]);
  return (
    <>
      <h3> Player Profile</h3>
      <img src={avatarUrl} />
      <h2> {name}</h2>
      <p>
        <b> Age: </b>
        {age}
      </p>
      <p>
        <b> city: </b> {city}
      </p>
      <p>
        <b> Gender: </b> {gender}
      </p>
      <p>
        <b> Role: </b> {role}
      </p>
    </>
  );
};
export default PlayerProfile;
