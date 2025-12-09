import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/authOptions";
//this is a protected backend api route 
export async function GET(){
    const session = await getServerSession(authOptions);
    console.log("hello")
    console.log(session)

    //it returns unauthorized if the user is not logged in
    if(!session){
        return NextResponse.json(
            {error: "Not authenticated"},
            {status: 401}
        );
    }
    //if user is verified it returns the complete data
    return NextResponse.json({
        user: session.user,
        hasAccessToken: !!session.accessToken,
        accessTokenPreview: session.accessToken
        ? `${session.accessToken.substring(0,20)}...`
        :null,
        message: "This is a protected API route"
    });
}