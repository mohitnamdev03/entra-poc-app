import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/authOptions";

//fetches data on server before the page sent to browser
export default async function ServerSideAuth() {
    //it fetches the session from config
  const session = await getServerSession(authOptions);

  if (!session) {
    //signed out state when server found no cookie
    return (
       <div className="border p-6 rounded shadow-sm bg-gray-200 border-gray-300">
      <h2 className="text-xl font-bold text-black mb-2">Server Side</h2>
        <p className="text-black text-sm">Waiting for login...</p>
      </div>
    );
  }

  return (
    //renders UI and display datas when access token found
    <div className="border p-6 rounded shadow-sm bg-gray-200 border-gray-300">
      <h2 className="text-xl font-bold text-black mb-2">Server Side</h2>
      <p className="text-sm text-black mb-4">
        Data is fetched Using API, on the server via getServerSession().
      </p>

      <div className="bg-gray-600 p-3 rounded text-sm break-all font-mono text-white">
        <p>User: {session.user?.name}</p>
        <p>Email: {session.user?.email}</p>
        <p className="mt-2 text-xs">
           Server Access Token Available: {session.accessToken ? "YES" : "NO"}
        </p>
      </div>
    </div>
  );
}