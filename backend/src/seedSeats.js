import mongoose from "mongoose";
import dotenv from "dotenv";
import Seat from "./models/Seat.js";

dotenv.config();

const rows =  ["A", "B", "C", "D", "E"];

const getPrice = (row) => {
    if(row === "A" || row === "B") return 300;
    if (row === "C" || row === "D") return 200;
    return 150;
}

const seedSeats = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);

        await Seat.deleteMany();
        const seats = [];
        rows.forEach((row) => {
            for( let i = 1; i<=8;i++){
                seats.push({
                     seatId: `${row}${i}`,
          row,
          number: i,
          price: getPrice(row),
          status: "available",
                })
            }
        })
        await Seat.insertMany(seats);
        console.log("seeded seats");
        process.exit();
    }catch(err){
        console.error("❌ Seeding failed", err);
    process.exit(1);
    }
}
seedSeats()