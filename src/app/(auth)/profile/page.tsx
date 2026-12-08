"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { UserProfile } from "@/redux/fetures/auth.Slice";

export default function UserProfilePage() {

  const dispatch = useAppDispatch();

  const { user, isLoading, error } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (!user) {
      dispatch(UserProfile());
    }
  }, [dispatch, user]);

  if (isLoading) {
    return <p>Loading profile...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>User Profile</h1>

      {user ? (
        <>
          <p>Welcome, {user.username}!</p>
          <p>Email: {user.email}</p>
          <p>User ID: {user.id}</p>
          <p>Verified: {user.isVerified ? "Yes" : "No"}</p>
        </>
      ) : (
        <p>Please login first.</p>
      )}
    </div>
  );
}
