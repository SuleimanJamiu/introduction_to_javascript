////////////////////////////
// GRADING SYSTEM PROGRAM//
//////////////////////////


                                //PART A

const score = parseInt(prompt("Enter a score between 1 - 100: "));

// //score = 40; RESULT -> Score: 40 | Grade: D — Near Pass
// // score = 70; RESULT -> Score: 70 | Grade: A — Distinction
// // score = 50; RESULT -> Score: 50 | Grade: C — Pass


if(score < 40){
    console.log(`Score: ${score} | Grade: F — Fail`);

}else if(score < 50){
    console.log(`Score: ${score} | Grade: D — Near Pass`);

}else if(score < 60){
    console.log(`Score: ${score} | Grade: C — Pass`);

}else if(score < 70){
    console.log(`Score: ${score} | Grade: B — Merit`);

}else{
    console.log(`Score: ${score} | Grade: A — Distinction`);
}


                                      //PART B

// using switch statement

const monthNumber = parseInt(prompt("Enter a month Number: "));

// const monthNumber = 12;

switch(monthNumber){
    case(1):
    console.log("January");
    break;

    case(2):
    console.log("February");
    break;

    case(3):
    console.log("March");
    break;

    case(4):
    console.log("April");
    break;

    case(5):
    console.log("May");
    break;

    case(6):
    console.log("June");
    break;

    case(7):
    console.log("July");
    break;

    case(8):
    console.log("August");
    break;

    case(9):
    console.log("September");
    break;

    case(10):
    console.log("October");
    break;

    case(11):
    console.log("November");
    break;

    default:
        console.log("December");
        break;
}