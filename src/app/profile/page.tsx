'use client'

import { signIn, signOut, useSession } from "next-auth/react";

export default function SignInButton() {
  const { data: session, status } = useSession();

  // Log the session data whenever it changes
  console.log("Session data:", session);
  console.log("Status:", status);

  return (
    <div>
      {session ? (
        <div>
          <h3>Welcome, {session.user?.name}</h3>
          <p>Email: {session.user?.email}</p>
        </div>
      ) : (
        <button onClick={() => signIn("google", {redirectTo: '/secret'})}>Sign in with Google</button>
      )}
      <button onClick={() => signOut()}>Sign out</button>
    </div>
  );
}
