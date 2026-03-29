// import clientPromise from "@/lib/mongodb"
// import { NextResponse } from "next/server"


// export async function GET(req, { params }) {
//   try {
//     const { username } = await params
    

//     const client = await clientPromise
//     const db = client.db("internX")

//     const profile = await db
//       .collection("client_profiles")
//       .findOne({ username })

//     if (!profile) {
//       return Response.json({ success: false }, { status: 404 })
//     }

//      profile._id = profile._id.toString()

//     return Response.json({
//       success: true,
//       profile,
//     })
//   } catch (error) {
//     console.error(error)
//     return Response.json({ success: false }, { status: 500 })
//   }
// }





// // its working, but i will recommend not to use PUT method since, for now we are not using edit option so the simple one where edit option is not usable.

// // export async function PUT(req, { params }) {
// //   try{
// //     const { username } = await params
// //     const body = await req.json()

// //     // // ❌ REMOVE _id from update
// //     delete body._id

// //     const client = await clientPromise
// //     const db = client.db("internX")

// //     const result = await db.collection("client_profiles").updateOne(
// //       { username },
// //       { $set: body }
// //     )

// //     if (result.matchedCount === 0) {
// //       return NextResponse.json(
// //         { success: false, message: "Profile not found" },
// //         { status: 404 }
// //       )
// //     }

// //     const updatedProfile = await db
// //       .collection("client_profiles")
// //       .findOne({ username })

// //     if (!updatedProfile) {
// //       return NextResponse.json(
// //         { success: false, message: "Updated profile not found" },
// //         { status: 404 }
// //       )
// //     }

// //     updatedProfile._id = updatedProfile._id.toString()

// //     return NextResponse.json({
// //       success: true,
// //       updatedProfile,
// //     })
// //   }catch (error) {
// //     console.error(error)
// //     return NextResponse.json({ success: false }, { status: 500 })
// //   }
// // }











import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { username } = await params;

    const profile = await User.findOne({ username });

    if (!profile) {
      return Response.json(
        { success: false, message: "Profile not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      profile,
    });

  } catch (error) {
    console.error("PROFILE API ERROR:", error);

    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

