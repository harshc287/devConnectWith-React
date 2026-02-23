import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUserById } from "../api/user.api";

const PublicProfile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserById(id).then(setUser);
  }, [id]);

  if (!user) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img src={user.image} className="w-32 h-32 rounded-full mb-4" />
      <h1 className="text-2xl font-bold">{user.firstName} {user.lastName}</h1>
      <p className="text-gray-500">{user.company?.title}</p>
      <p className="mt-4">{user.address?.city}, {user.address?.state}</p>
    </div>
  );
};

export default PublicProfile;