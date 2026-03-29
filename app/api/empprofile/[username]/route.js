// import clientPromise from "@/lib/mongodb"

// export async function GET(req, { params }) {
//   try {
//     // console.log("PARAMS:", params)

//     const { username } = await params

//     const client = await clientPromise
//     const db = client.db("internX")

//     const empprofile = await db
//       .collection("employee_profiles")
//       .findOne({ username })

//     if (!empprofile) {
//       return Response.json({ success: false }, { status: 404 })
//     }

//      empprofile._id = empprofile._id.toString()

//     return Response.json({
//       success: true,
//       empprofile,
//     })
//   } catch (error) {
//     console.error(error)
//     return Response.json({ success: false }, { status: 500 })
//   }
// }







// import connectDB from "@/lib/mongodb";
// import Employee from "@/lib/models/Employee";

// export async function GET(request, { params }) {
//   try {
//     await connectDB();

//     const { username } = await params;

//     const empprofile = await Employee.findOne({ username });

//     if (!empprofile) {
//       return Response.json(
//         { success: false, message: "Empprofile not found" },
//         { status: 404 }
//       );
//     }

//     return Response.json({
//       success: true,
//       empprofile,
//     });

//   } catch (error) {
//     console.error("Empprofile API ERROR:", error);

//     return Response.json(
//       { success: false, message: error.message },
//       { status: 500 }
//     );
//   }
// }










import connectDB from "@/lib/mongodb";
import Job from "@/lib/models/Job";
import Employee from "@/lib/models/Employee";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const session = await getServerSession(authOptions);
    
    if (!session || session.user.role !== "employee") {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 403 }
      )
    }

    const { username } = await params;

    const empprofile = await Employee.findOne({ username });

    if (!empprofile) {
      return Response.json(
        { success: false, message: "Empprofile not found" },
        { status: 404 }
      );
    }

    const jobs = await Job.find({ employeeId: session.user.id, })
    .sort({ createdAt: -1 }) // newest first

    const totalJobs = await Job.countDocuments({ employeeId: empprofile._id });
    

    return Response.json({
      success: true,
      empprofile,
      totalJobs,
    });


  } catch (error) {
    console.error("Empprofile API ERROR:", error);

    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
