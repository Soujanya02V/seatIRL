const seats = [];
const rows = ["A","B","C","D","E"];

rows.forEach((row) =>{
    for(let i =0;i<= 8;i++){
        let price;
         if (row === "A" || row === "B") price = 300;
        else if (row === "C" || row === "D") price = 200;
        else price = 150;

        seats.push({
            id: `${row}${i}`,
            row,
            number:i,
            price,
            status: Math.random() < 0.2 ? "booked" : "available",
        })

    }
})

export default seats;