// import clientPromise from "@/lib/mongodb"

// export async function GET(req, { params }) {
//   try {
//     // console.log("PARAMS:", params)

//     const { jobId } = await params

//     const client = await clientPromise
//     const db = client.db("internX")

//     const jobdetails = await db
//       .collection("jobs")
//       .findOne({ jobId })

//     if (!jobdetails) {
//       return Response.json({ success: false }, { status: 404 })
//     }

//      jobdetails._id = jobdetails._id.toString()

//     return Response.json({
//       success: true,
//       jobdetails,
//     })
//   } catch (error) {
//     console.error(error)
//     return Response.json({ success: false }, { status: 500 })
//   }
// }





import connectDB from "@/lib/mongodb";
import Job from "@/lib/models/Job"


export async function GET(req, { params }) {
  try {
    const { jobId } = await params;

    await connectDB();

    const jobdetails = await Job.findOne({ jobId });

    if (!jobdetails) {
      return Response.json({ success: false }, { status: 404 });
    }

    return Response.json({
      success: true,
      jobdetails,
    });

  } catch (error) {
    console.error(error);
    return Response.json({ success: false }, { status: 500 });
  }
}
