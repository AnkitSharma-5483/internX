// import clientPromise from "@/lib/mongodb"
    
// export async function GET(request) {
//     try {
//         const { searchParams } = new URL(request.url)
//         const employeeId = searchParams.get("employeeId")
        
//         if (!employeeId) {
//             return Response.json(
//                 { success: false, message: "Unauthorized: employeeId missing" },
//                 { status: 401 }
//             )
//         }

//         const client = await clientPromise
//         const db = client.db("internX")
//         const collection = db.collection("jobs")

//         const jobs = await collection
//         .find({ employeeId })
//         .sort({ createdAt: -1 }) // newest first
//         .toArray()

//         return Response.json({
//         success: true,
//         jobs
//         })
//     } catch (err) {
//         return Response.json(
//             { success: false, message: "Failed to fetch posted jobs" },
//             { status: 500 }
//         )
//     }
// }





    
// export async function DELETE(request) {
//     try {
//         const { searchParams } = new URL(request.url)
//         const employeeId = searchParams.get("employeeId")
//         const jobId = searchParams.get("jobId")
        
//         if (!employeeId || !jobId) {
//             return Response.json(
//                 { success: false, message: "Unauthorized: employeeId and jobId missing" },
//                 { status: 401 }
//             )
//         }

//         const client = await clientPromise
//         const db = client.db("internX")
//         const collection = db.collection("jobs")

//         // Delete only if job belongs to this employee
//         const result = await collection.deleteOne({jobId: jobId, employeeId: employeeId})

//         if (result.deletedCount === 0) {
//             return Response.json(
//                 { success: false, message: "Job not found or unauthorized" },
//                 { status: 404 }
//             )
//         }

//         // decrement job count in employee profile
//         const updatedEmployee = await db
//         .collection("employee_profiles")
//         .findOneAndUpdate(
//             { employeeId, jobcount: { $gt: 0 } }, // only if > 0
//             { $inc: { jobcount: -1 } },
//             { returnDocument: "after" }
//         )

//         return Response.json({
//             success: true,
//             message: "Job deleted successfully",
//             jobcount: updatedEmployee?.value?.jobcount ?? 0         // Nullish Coalescing (??)
//         })
//     } catch (err) {
//         return Response.json(
//             { success: false, message: "Failed to fetch posted jobs" },
//             { status: 500 }
//         )
//     }
// }











// import clientPromise from "@/lib/mongodb"
// import { getServerSession } from "next-auth"
// import { authOptions } from "../auth/[...nextauth]/route"

// // ======================
// // GET - Fetch jobs posted by logged-in employee
// // ======================
// export async function GET(request) {
//   try {
//     const session = await getServerSession(authOptions)

//     if (!session || session.user.role !== "employee") {
//       return Response.json(
//         { success: false, message: "Unauthorized" },
//         { status: 403 }
//       )
//     }

//     const employeeId = session.user.id

//     const client = await clientPromise   // ✅ FIXED (added await)
//     const db = client.db("internX")

//     const jobs = await db
//       .collection("jobs")
//       .find({ employeeId })
//       .sort({ createdAt: -1 })
//       .toArray()

//     return Response.json({
//       success: true,
//       jobs
//     })

//   } catch (err) {
//     return Response.json(
//       { success: false, message: "Failed to fetch posted jobs" },
//       { status: 500 }
//     )
//   }
// }


// // ======================
// // DELETE - Delete a job
// // ======================
// export async function DELETE(request) {
//   try {
//     const session = await getServerSession(authOptions)

//     if (!session || session.user.role !== "employee") {
//       return Response.json(
//         { success: false, message: "Unauthorized" },
//         { status: 403 }
//       )
//     }

//     const { searchParams } = new URL(request.url)
//     const jobId = searchParams.get("jobId")

//     if (!jobId) {
//       return Response.json(
//         { success: false, message: "jobId missing" },
//         { status: 400 }
//       )
//     }

//     const employeeId = session.user.id

//     const client = await clientPromise
//     const db = client.db("internX")

//     // Delete only if job belongs to logged-in employee
//     const result = await db.collection("jobs").deleteOne({
//       jobId,
//       employeeId
//     })

//     if (result.deletedCount === 0) {
//       return Response.json(
//         { success: false, message: "Not found or unauthorized" },
//         { status: 404 }
//       )
//     }

//     // Decrement jobcount safely
//     await db.collection("employee_profiles").updateOne(
//       { employeeId, jobcount: { $gt: 0 } },
//       { $inc: { jobcount: -1 } }
//     )

//     return Response.json({
//       success: true,
//       message: "Deleted successfully"
//     })

//   } catch (err) {
//     return Response.json(
//       { success: false, message: "Server error" },
//       { status: 500 }
//     )
//   }
// }















import connectDB from "@/lib/mongodb";
import Job from "@/lib/models/Job";
import Employee from "@/lib/models/Employee";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

    
export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "employee") {
            return Response.json(
                { success: false, message: "Unauthorized" },
                { status: 403 }
            )
        }

        await connectDB();

        // const employeeId = new ObjectId(session.user.id)

        const jobs = await Job.find({ employeeId: session.user.id, })
        .sort({ createdAt: -1 }) // newest first

        const totalJobs = await Job.countDocuments({ employeeId: session.user.id, });

        return Response.json({
            success: true,
            jobs,
            totalJobs
        });
    } catch (err) {
        return Response.json(
            { success: false, message: "Failed to fetch posted jobs" },
            { status: 500 }
        )
    }
}





    
export async function DELETE(request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "employee") {
            return Response.json(
                { success: false, message: "Unauthorized" },
                { status: 403 }
            )
        }

        const { searchParams } = new URL(request.url)
        // const employeeId = searchParams.get("employeeId")
        const jobId = searchParams.get("jobId")
        
        if (!jobId) {
            return Response.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            )
        }

        await connectDB();

        const deletedJob = await Job.findOneAndDelete({
            jobId,
            employeeId: session.user.id,
        });

        if (!deletedJob) {
            return Response.json(
                { success: false, message: "Job not found or unauthorized" },
                { status: 404 }
            );
        }

        // const totalJobs = await Job.countDocuments({
        //     employeeId: session.user.id,
        // });

        // Decrement jobcount safely
        await Employee.findByIdAndUpdate(
            session.user.id,
            { $inc: { jobcount: -1 } }
        )

        return Response.json({
            success: true,
            message: "Job deleted successfully",
            // totalJobs
        });
        
    } catch (err) {
        return Response.json(
            { success: false, message: "Failed to fetch posted jobs" },
            { status: 500 }
        )
    }
}