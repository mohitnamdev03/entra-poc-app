import Image from "next/image";
import ClientSideAuth from "./components/ClientSideAuth";
import ServerSideAuth from "./components/ServerSideAuth";
//It renders both component Clientside & ServerSide Auth Component and a button to text backend route
export default function Home() {
  return (
    <main className="min-h-screen bg-white p-10 max-w-4xl mx-auto">
      <h1 className="text-2xl text-black font-bold mb-8">Home</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        
        <div>
          <ClientSideAuth />
        </div>

        <div>
          <ServerSideAuth />
        </div>

      </div>

      <div className="mt-10 p-6 bg-white text-black rounded">
        <p className="mb-4">Click button below to go to secured protected API route <b>/api/profile</b></p>
        
        <button className="bg-blue-600 text-sm cursor-pointer text-white px-4 py-2 rounded">
                <a href="/api/profile" target="_blank" className="">
                API Profile Route
        </a>
        </button>
      </div>
    </main>
  );
}
