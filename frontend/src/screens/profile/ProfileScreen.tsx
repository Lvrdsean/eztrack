// frontend/pages/profile.jsx (or wherever you want to fetch profile)
import { useEffect, useState } from 'react';
import { getAuth } from 'firebase/auth';
import axios from 'axios';
import React from 'react';

interface UserProfile {
  email: string;
  firebase_uid: string;
}

export default function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const auth = getAuth();  // Firebase Auth instance (assuming Firebase initialized)

  useEffect(() => {
    // Only attempt to fetch profile if a user is logged in
    const currentUser = auth.currentUser;
    if (!currentUser) return;
    // Get the Firebase ID token for the current user
    currentUser.getIdToken().then((token) => {
      // Call our Express API with the token in Authorization header
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        setProfile(response.data);
      })
      .catch(error => {
        console.error('Failed to fetch profile:', error);
      });
    });
  }, [auth.currentUser]);

  if (!profile) {
    return <p>Loading profile...</p>;
  }
  return (
    <div>
      <h1>Welcome, {profile.email}!</h1>
      <p>Your UID: {profile.firebase_uid}</p>
      {/* Render other profile info as needed */}
    </div>
  );
}
