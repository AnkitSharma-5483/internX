// import clientPromise from "@/lib/mongodb"
// import { randomUUID } from "crypto"

// export async function POST(request) {
//     try {
//         const body = await request.json()

//         if (!body.email) {
//           return Response.json(
//             { success: false, message: "Unauthorized: email is missing" },
//             { status: 401 }
//           )
//         }

//         body.employeeId = randomUUID() // unique job id
//         body.username = body.username.toLowerCase().trim()
//         body.createdAt = new Date()
        
//         const client = await clientPromise;
//         const db = client.db("internX")
        
//         const existingUser = await db
//           .collection("employee_profiles")
//           .findOne({ email: body.email })

//         if (!existingUser) {
//           return Response.json(
//             { success: false, message: "Invalid email" },
//             { status: 403 }
//           )
//         }

//         const result = await db.collection("employee_profiles").findOneAndUpdate(
//             { email: body.email },          // filter
//             {
//             $set: {
//               ...body,                      // add extra fields from generate page
//               updatedAt: new Date()
//             }
//           },
//           { returnDocument: "after" }       // get updated document
//         )
        
//         return Response.json({ success: true, error: false,  message: 'Your Employee internX has been generated', extraMessage: 'Now login through this email', employeeId: body.employeeId, result: result.value })
//     } catch (err) {
//     // ✅ duplicate key error (employeeId unique index)
//     if (err.code === 11000) {
//       return Response.json(
//         {
//           success: false,
//           error: true,
//           message: "Duplicate job detected"
//         },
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
import Employee from "@/lib/models/Employee";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    if (!body.email || body.email.trim() === "") {
      return Response.json(
        { success: false, message: "Unauthorized: email is missing" },
        { status: 401 }
      );
    }

    const normalizedEmail = body.email.toLowerCase().trim();

    const existingEmployee = await Employee.findOne({
      email: normalizedEmail,
    });

    if (!existingEmployee) {
      return Response.json(
        { success: false, message: "Invalid email" },
        { status: 403 }
      );
    }

    // Update existingEmployee profile fields
    existingEmployee.course = body.course;
    existingEmployee.username = body.username;
    existingEmployee.contact = body.contact;
    existingEmployee.country = body.country;
    existingEmployee.picture = body.picture;
    existingEmployee.about = body.about;
    existingEmployee.skills = body.skills;
    existingEmployee.education = body.education;
    existingEmployee.experience = body.experience;
    existingEmployee.department = body.department;
    existingEmployee.company_details = body.company_details;

    await existingEmployee.save();

    return Response.json({
      success: true,
      message: "Your Employee internX has been generated",
      extraMessage: "Now login through this email",
      result: existingEmployee,
    });

  } catch (err) {
    console.error("GENERATE API ERROR:", err);

    return Response.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
