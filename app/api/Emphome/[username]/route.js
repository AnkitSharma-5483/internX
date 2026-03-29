// import clientPromise from "@/lib/mongodb"

// export async function GET(req, { params }) {
//   try {
//     // console.log("PARAMS:", params)

//     const { username } = await params

//     const client = await clientPromise
//     const db = client.db("internX")

//     const home = await db
//       .collection("employee_profiles")
//       .findOne({ username })

//     if (!home) {
//       return Response.json({ success: false }, { status: 404 })
//     }

//      home._id = home._id.toString()

//     return Response.json({
//       success: true,
//       home,
//     })
//   } catch (error) {
//     console.error(error)
//     return Response.json({ success: false }, { status: 500 })
//   }
// }




import connectDB from "@/lib/mongodb";
import Employee from "@/lib/models/Employee";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { username } = await params;

    const home = await Employee.findOne({ username });

    if (!home) {
      return Response.json(
        { success: false, message: "Home not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      home,
    });

  } catch (error) {
    console.error("HOME API ERROR:", error);

    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}