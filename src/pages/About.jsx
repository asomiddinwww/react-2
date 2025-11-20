import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const About = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoader(true);
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setData(res.data))
      .catch((error) => setError(error))
      .finally(() => setLoader(false));
  }, []);

  if (loader) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error.message}</h2>;

  return (
    <div className="w-full p-5 grid grid-cols-4 gap-2">
      {data.map((user) => (
        <Link to={`/users/${user.id}`} key={user.id} className="p-3 bg-amber-300 rounded-2xl">
            <p>{user.name}</p>
            <h1>{user.img}</h1>
            <h1>{user.email}</h1>
            <h1>{user.address.zipcode}</h1>
        </Link>
      ))}
    </div>
  );
};

export default About;
