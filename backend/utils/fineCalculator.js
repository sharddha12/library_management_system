export const calculateFine = (borrowDate, returnDate) => {
  const allowedDays = 7;  // Free period
  const finePerDay = 10;  // Rs.10/day fine

  const diffMs = returnDate.getTime() - borrowDate.getTime();
  const borrowedDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (borrowedDays <= allowedDays) return 0;

  const extraDays = borrowedDays - allowedDays;
  return extraDays * finePerDay;
};
