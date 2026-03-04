import React, { useEffect, useState } from "react";

const Welcome = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const uname = localStorage.getItem("o-username");
    setUsername(uname);
  }, []);

  return (
    <div className="welcomeContainer">
      <div className="welcome">
        <h1 className="welcomeHeading">
          Welcome back, {username ? username : "Admin"}!
        </h1>
        <p className="welcomeContent">Have a great day!!</p>
      </div>
    </div>
  );
};

export default Welcome;
