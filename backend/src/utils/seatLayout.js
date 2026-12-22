export const THEATRE_ROWS = [
  { row: "A", count: 12, price: 150, tier: "Classic" },
  { row: "B", count: 12, price: 150, tier: "Classic" },
  { row: "C", count: 12, price: 150, tier: "Classic" },
  { row: "D", count: 12, price: 200, tier: "Executive" },
  { row: "E", count: 12, price: 200, tier: "Executive" },
  { row: "F", count: 12, price: 200, tier: "Executive" },
  { row: "G", count: 12, price: 200, tier: "Executive" },
  { row: "H", count: 12, price: 300, tier: "Premium" },
  { row: "I", count: 12, price: 300, tier: "Premium" },
  { row: "J", count: 12, price: 300, tier: "Premium" },
];

export const generateTheatreSeats = () => {
  const seats = [];

  THEATRE_ROWS.forEach(({ row, count, price }) => {
    for (let i = 1; i <= count; i++) {
      seats.push({
        seatId: `${row}${i}`,
        row,
        number: i,
        price,
        status: "available",
      });
    }
  });

  return seats;
};
