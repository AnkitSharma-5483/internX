// import clientPromise from "@/lib/mongodb"

// export async function POST(request) {
//   try {
//     const body = await request.json()

//     if (!body.email) {
//       return Response.json(
//         { success: false, message: "Unauthorized: email is missing" },
//         { status: 401 }
//       )
//     }

//     const client = await clientPromise
//     const db = client.db("internX")

//     // verify email exists
//     const existingUser = await db
//       .collection("client_profiles")
//       .findOne({ email: body.email })

//     if (!existingUser) {
//       return Response.json(
//         { success: false, message: "Invalid email" },
//         { status: 403 }
//       )
//     }

//     // insert profile details
//     const result = await db.collection("client_profiles").findOneAndUpdate(
//         { email: body.email },          // filter
//         {
//         $set: {
//           ...body,                      // add extra fields from generate page
//           updatedAt: new Date()
//         }
//       },
//       { returnDocument: "after" }       // get updated document
//     )

//     return Response.json({
//       success: true,
//       error: false,
//       message: "Your internX has been generated",
//       result: result.value
//     })
//   } catch (err) {
//     // ✅ duplicate key error (entry unique index)
//     if (err.code === 11000) {
//       return Response.json(
//         {success: false, error: true, message: "Duplicate entry detected"},
//         { status: 409 }
//       )
//     }

//     return Response.json(
//       {
//         success: false,
//         error: true,
//         message: "Internal server error"
//       },
//       { status: 500 }
//     )
//   }
// }







import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    if (!body.email || body.email.trim() === "") {
      return Response.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const normalizedEmail = body.email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (!existingUser) {
      return Response.json(
        { success: false, message: "Invalid email" },
        { status: 403 }
      );
    }

    // Update user profile fields
    existingUser.course = body.course;
    existingUser.username = body.username;
    existingUser.contact = body.contact;
    existingUser.country = body.country;
    existingUser.picture = body.picture;
    existingUser.about = body.about;
    existingUser.skills = body.skills;
    existingUser.education = body.education;
    existingUser.experience = body.experience;

    await existingUser.save();

    return Response.json({
      success: true,
      message: "Your internX has been generated",
      result: existingUser,
    });

  } catch (error) {
    console.error("GENERATE API ERROR:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Internal server error",
      },
      { status: 500 }
    );
  }
}
