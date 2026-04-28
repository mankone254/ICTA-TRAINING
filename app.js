// a function to calculate the number of days between two dates
function calculateDaysBetweenDates(date1, date2) {
    // Convert the input dates to Date objects
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    // Calculate the difference in time (in milliseconds)
    const timeDifference = Math.abs(d2 - d1);
    // Convert the time difference from milliseconds to days
    const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));
    return daysDifference;
}

// Example usage:
const date1 = "2024-01-01";
const date2 = "2024-01-15";
const daysBetween = calculateDaysBetweenDates(date1, date2);
console.log(`The number of days between ${date1} and ${date2} is: ${daysBetween}`);

