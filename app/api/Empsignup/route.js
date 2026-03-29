// import clientPromise from "@/lib/mongodb"
// import User from "@/lib/models/User";
// import bcrypt from "bcryptjs"


// export async function POST(request) {
//     try{
//         const body = await request.json()
//         const { email, password, role } = body

//         // Validate input exists  
//         // Do NOT remove this from backend. because Someone can Use Postman, Thunder Client to Call /api/SignUp directly and Send invalid email manually like abc, test@test
//         if (!email || !password) {
//             return Response.json({
//                 success: false,
//                 error: true,
//                 message: "*Email and password are required"
//             }, { status: 400 })
//         }

//         const normalizedEmail = email.toLowerCase().trim();
//         let errors = {}; // it creates an empty JavaScript object to collect the errors messages
        
//         // Validate email format
//         const eregex = /^[a-zA-Z0-9._%+-]{6,}@gmail\.com$/;

//         if (!eregex.test(email)) {
//             errors.email = "*Invalid email!!";
//         }

//         // Validate password format
//         const pregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;

//         if (!pregex.test(password)) {
//             errors.password = "*Invalid password!!";
//         }

//         if (Object.keys(errors).length > 0) {
//             return Response.json({
//                 success: false,
//                 error: true,
//                 errors
//             }, { status: 400 });
//         }
        
//         const client = await clientPromise;
//         const db = client.db("internX")
//         const collection = db.collection("employee_profiles")
        
//         // if the email is already used then you can't create the internX
//         const existingUser = await collection.findOne({email: email})

//         if(existingUser){
//             return Response.json({success: false, error: true ,  message: 'This email already exists!', result: null})
//         }

//         // Hash password
//         const hashedPassword = await bcrypt.hash(password, 10)

//         const result = await collection.insertOne({
//             email: normalizedEmail, 
//             password: hashedPassword, 
//             role: role || "employee",
//             createdAt: new Date(),
//         })

//         return Response.json({ success: true, error: false,  message: "You've successfully signed up", result: result })


//     }catch (error) {
//         console.error(error)
//         return Response.json({
//         success: false,
//         error: true,
//         message: "Internal Server Error"
//         }, { status: 500 })
//     }    
// }






import connectDB from "@/lib/mongodb";
import Employee from "@/lib/models/Employee";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "*Email and password are required",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    let errors = {};

    const eregex = /^[a-zA-Z0-9._%+-]{6,}@gmail\.com$/;
    if (!eregex.test(normalizedEmail)) {
      errors.email = "*Invalid email!!";
    }

    const pregex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;

    if (!pregex.test(password)) {
      errors.password = "*Invalid password!!";
    }

    if (Object.keys(errors).length > 0) {
      return Response.json(
        {
          success: false,
          error: true,
          errors,
        },
        { status: 400 }
      );
    }

    const existingEmployee = await Employee.findOne({
      email: normalizedEmail,
    });

    if (existingEmployee) {
      return Response.json({
        success: false,
        error: true,
        message: "This email already exists!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newEmployee = await Employee.create({
      email: normalizedEmail,
      password: hashedPassword,
      role: "employee",
    });

    return Response.json({
      success: true,
      error: false,
      message: "You've successfully signed up",
      Employee: newEmployee,
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: true,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
