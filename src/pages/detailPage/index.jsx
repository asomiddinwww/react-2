import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const UserDetail = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoader(true);

    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setLoader(false);
      });
  }, [id]);

  if (loader) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error.message}</h2>;
  if (!user) return <h2>User Not Found</h2>;

  return (
    <div className="p-5 bg-white rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold mb-3">{user.name}</h1>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      {user.address && (
        <>
          <p><strong>City:</strong> {user.address.city}</p>
          <p><strong>Street:</strong> {user.address.street}</p>
          <p><strong>Zipcode:</strong> {user.address.zipcode}</p>
        </>
      )}
    </div>
  );
};

export default UserDetail;
