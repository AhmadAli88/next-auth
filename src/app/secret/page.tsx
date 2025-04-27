
'use client'

import { useSession } from "next-auth/react";
import {redirect} from 'next/navigation'

export default function SecretPage() {
  const { data: session, status } = useSession();
if(!session){
//   return <div>Not authenticated</div>
return redirect('/profile')
}
  // Log the session data whenever it changes
  console.log("Session data:", session);
  console.log("Status:", status);

  return (
    <div>
      <h1>Secret Page</h1>
      <p className="text-center">This is a secret page that requires authentication. Hy Ahmad </p>
    </div>
  );
}
