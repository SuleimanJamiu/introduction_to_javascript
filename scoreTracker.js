////////////////////////////
// SCORE TRACKER PROGRAM //
//////////////////////////

let totalScore = Number(0);
let count = 0;
const scoreCount = ["first", "second"];

//SCORE TRACKER FUNCTION
const scoreTracker = (studentScore)=>{
    //CHECKS IF FIRST SCORE IS 45 AND PREPARE FOR NEXT SCORE BY INCREMENTING COUNT
    if (studentScore === 45 && count === 0){
        totalScore += studentScore;
        console.log(`Total Score after adding 45: ${totalScore}`);
        count += 1;

    //CHECKS IF SECOND SCORE IS 30 AND PREPARE BONUS ROUND FOR DOUBLE SCORE BY INCREMENTING COUNT
    }else if(studentScore === 30 && count=== 1){
        totalScore += studentScore;
        console.log(`Total Score after adding 30: ${totalScore}`);
        count += 1;
    //DECREMENT THE VALUE OF TOTAL SCORE IF AN ERROR VALUE IS ENTERED FOR FIRST OR SECOND SCORE    
    }else{
        totalScore -= 5;
        console.log(`Total Score after an error entry: ${totalScore}`);
    }
}


//LOOP FOR THE SCORE TRACKER
//TAKES IN TWO SCORES 45 AND 30 SEQUENTIALLY AND DOUBLES TOTAL SCORE IF BONUS ROUND IS TRUE
while(count < 2){

    //ACCEPTS STUDENTS SCORE: FIRST SCORE MUST BE 45 AND SECOND 30
    if(count === 0){
        const studentScore = Number(prompt(`Enter 45 for ${scoreCount[count]} student score here: `));
        scoreTracker(studentScore);

    }else if(count === 1){
        const studentScore = Number(prompt(`Enter 30 for ${scoreCount[count]} student score here: `));
        scoreTracker(studentScore);
    }
        
    //COMPUTE DOUBLE SCORE FOR BONUS ROUND, GIVE THE FINAL OUTPUT, AND BREAK THE LOOP
    if (count === 2){
        const bonusRound = prompt("Enter 'True' or 'False' for bonus round status: ");
        if(bonusRound.toLowerCase() === "true"){
            totalScore *= 2;
            console.log(`Total Score after a bonus round is confirmed: ${totalScore}`);
            console.log(`Total Score remaining when divided by 7: ${totalScore%7}`);
            break;
        }else{
            console.log(`Total Score remaining when divided by 7: ${totalScore%7}`);
            break;
        }
    }
}
