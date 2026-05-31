//////////////////////////////
// TYPE CONVERSION PROGRAM //
////////////////////////////

let studentAge = "19";
let examScore = "74.5";
let passMark = "50";
let studentName = 101;

//convert studentAge to a whole number

// convert the variable studentAge and make it accessable anywhere with the new data-type.
studentAge = parseInt(studentAge);
// convert the variable examScore and make it accessable anywhere with the new data-type.
examScore = parseFloat(examScore);
// convert the variable passMark and make it accessable anywhere with the new data-type.
passMark = Number(passMark);
// convert the variable studentName and make it accessable anywhere with the new data-type.
studentName = String(studentName);

//log type and value of all conversion
console.log("The type of studentAge is " +typeof(studentAge)+ ` and the value is: ${studentAge}`);
console.log("The type of examScore is " +typeof(examScore)+ ` and the value is: ${examScore}`);
console.log("The type of passMark is " +typeof(passMark)+ ` and the value is: ${passMark}`);
console.log("The type of studentName is " +typeof(studentName)+ ` and the value is: ${studentName}`);

//check and log boolean value of examscore greater than passmark
console.log("Is exam score greater than passmark?", examScore > passMark);


