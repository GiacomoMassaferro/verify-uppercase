const words = ["Sassi", "animali", "criceti", "avone"];

const hasUppercase = words.some(word => word !== word.toLowerCase());

console.log(hasUppercase);