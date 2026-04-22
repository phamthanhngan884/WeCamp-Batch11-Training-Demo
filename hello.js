// JavaScript Practice

// 1. Variable declarations
var fullName = "Pham Thi Thanh Ngan";
let age = 22;
const city = "Ho Chi Minh City";

console.log("Full Name:", fullName);
console.log("Age:", age);
console.log("City:", city);

// 2. Five basic data types
let programName = "WeCamp Batch 11"; // string
let currentAge = 22;                 // number
let isParticipant = true;            // boolean
let favoriteLanguage = null;         // null
let dreamJob;                        // undefined

console.log("\n--- Data Types ---");
console.log("Program Name:", programName, "-", typeof programName);
console.log("Current Age:", currentAge, "-", typeof currentAge);
console.log("Is Participant:", isParticipant, "-", typeof isParticipant);
console.log("Favorite Language:", favoriteLanguage);
console.log("Dream Job:", dreamJob, "-", typeof dreamJob);

// 3. Logical operators
let livesInHCM = true;
let joinsWeCamp = true;
let knowsJavaScript = false;

console.log("\n--- Logical Operators ---");
console.log("livesInHCM && joinsWeCamp =", livesInHCM && joinsWeCamp);
console.log("knowsJavaScript || joinsWeCamp =", knowsJavaScript || joinsWeCamp);
console.log("!knowsJavaScript =", !knowsJavaScript);

// 4. Compound assignment operators
let studyHours = 8;

console.log("\n--- Compound Assignment Operators ---");
console.log("Initial study hours:", studyHours);

studyHours += 2;
console.log("After += 2:", studyHours);

studyHours -= 1;
console.log("After -= 1:", studyHours);

studyHours *= 2;
console.log("After *= 2:", studyHours);

studyHours /= 3;
console.log("After /= 3:", studyHours);