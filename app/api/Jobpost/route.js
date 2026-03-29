import { randomUUID } from "crypto"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"
import connectDB from "@/lib/mongodb"
import Job from "@/lib/models/Job"
import Employee from "@/lib/models/Employee"

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "employee") {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 403 }
      )
    }

    await connectDB()

    const body = await request.json()

    const newJob = await Job.create({
      ...body,
      jobId: randomUUID().toLowerCase(),
      employeeId: session.user.id
    })

    await Employee.findByIdAndUpdate(
      session.user.id,
      { $inc: { jobcount: 1 } }
    )

    return Response.json({
      success: true,
      message: "Job posted successfully",
      job: newJob
    })

  } catch (err) {
    console.error(err)

    if (err.code === 11000) {
      return Response.json(
        { success: false, message: "Duplicate job detected" },
        { status: 409 }
      )
    }

    return Response.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    )
  }
}

// ONE IMPORTANT STEP (do this once)
// Create a unique index on jobId in MongoDB
// (Compass → Shell → paste)


// db.jobs.createIndex({ jobId: 1 }, { unique: true })



export async function GET() {
  try {
    await connectDB()

    const jobs = await Job.find()
      .sort({ createdAt: -1 })
      .populate("employeeId", "username company_name")

    return Response.json({
      success: true,
      jobs
    })

  } catch (err) {
    console.error(err)
    return Response.json(
      { success: false, message: "Failed to fetch jobs" },
      { status: 500 }
    )
  }
}







// import connectDB from "@/lib/mongodb";
// import Job from "@/lib/models/Job";
// import Employee from "@/lib/models/Employee";
// import { randomUUID } from "crypto";
// import { getServerSession } from "next-auth";
// import { authOptions } from "../auth/[...nextauth]/route";

// export async function POST(request) {
//   const session = await getServerSession(authOptions);

//   if (!session || session.user.role !== "employee") {
//     return Response.json(
//       { success: false, message: "Unauthorized" },
//       { status: 403 }
//     );
//   }

//   try {
//     await connectDB();

//     const body = await request.json();

//     const employee = await Employee.findById(session.user.id);

//     if (!employee) {
//       return Response.json(
//         { success: false, message: "Invalid employee" },
//         { status: 403 }
//       );
//     }

//     const newJob = await Job.create({
//       ...body,
//       jobId: randomUUID(),
//       employeeId: employee._id,
//     });

//     return Response.json({
//       success: true,
//       message: "Your job has been posted",
//       username: employee.username,
//       job: newJob,
//     });

//   } catch (err) {
//     return Response.json(
//       { success: false, message: err.message },
//       { status: 500 }
//     );
//   }
// }



// export async function GET() {
//   try {
//     await connectDB();

//     const jobs = await Job.find({})
//       .sort({ createdAt: -1 });

//     return Response.json({
//       success: true,
//       jobs,
//     });

//   } catch (err) {
//     return Response.json(
//       { success: false, message: "Failed to fetch jobs" },
//       { status: 500 }
//     );
//   }
// }
