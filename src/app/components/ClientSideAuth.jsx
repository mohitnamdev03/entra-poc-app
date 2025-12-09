"use client"

import { useSession, signIn, signOut } from "next-auth/react"

export default function ClientSideAuth(){
    //hook checks authentication status in browser
    const { data: session, status} = useSession();

    if(status === "loading") return <p>Loading Client Side Data</p>

    //opens the signin page if session not found
    if(!session){
        return (
     <div className="border p-6 rounded shadow-sm bg-gray-200 border-gray-300">
      <h2 className="text-xl font-bold text-black mb-2">Client Side</h2>
      <p className="text-sm text-black mb-4">
        Renders data Without API immediately in browser.
      </p>
        <button onClick={() => signIn("azure-ad")} className="bg-blue-600 text-sm cursor-pointer text-white px-4 py-2 rounded">
          Sign In
        </button>
      </div>
    );
    }

    return (
        //Data display immediately that is available in browser context
    <div className="border p-6 rounded shadow-sm bg-gray-200 border-gray-300">
      <h2 className="text-xl font-bold text-black mb-2">Client Side</h2>
      <p className="text-sm text-black mb-4">
        Without API, Data is rendered immediately in browser.
      </p>
      
      <div className="bg-gray-600 p-3 rounded text-sm break-all font-mono text-white">
        <p>User: {session.user?.name}</p>
        <p>Email: {session.user?.email}</p>
        <p className="mt-2 text-xs">
            Authenticated via Client Hook
        </p>
      </div>

      <button onClick={() => signOut()} className="mt-4 bg-red-600 text-sm cursor-pointer text-white px-4 py-2 rounded">
        Sign Out
      </button>
    </div>
  );
}