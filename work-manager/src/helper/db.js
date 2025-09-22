// import mongoose from "mongoose";
// export const connectDB = async () => {

//     try {
//         const { connection } = await mongoose.connect(process.env.MONGO_DB_URL, {
//             dbName: "Work_manager",
//         });

//         console.log("Db connected...");
//         console.log(connection);

//     }
//     catch (error) {
//         console.log("not connected with Db");
//         console.log(error);
//     }

// };

// import { User } from "../models/user";
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_DB_URL, {
            dbName: "Work_manager",
        });

        console.log(" DB connected...");
        console.log("Host:", conn.connection.host);
        console.log("DB Name:", conn.connection.name);


        // testing of user creation..
        // const uuser = new User({

        //     "name": "Arpit",
        //     "email": "admin@gmail.com",
        //     "password": "admin",
        //     "is_admin": true
        // });
        // await uuser.save();
        // console.log("user is creayed ..");



    } catch (error) {
        console.log("Not connected with DB");
        console.error(error.message);
    }
};

