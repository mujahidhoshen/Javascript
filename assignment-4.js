// * Problem-1

function totalFine( fare ) {
    if(typeof fare !== "number" || fare < 0){
        return "Invalid"
    }
    let ticketPrice = fare;
    let fine = ticketPrice * (20 / 100);
    const serviceCharge = 30;
    let allFine = ticketPrice + fine + serviceCharge;
    return allFine;
}



// * Problem-2

function  onlyCharacter( str ) {
    if(typeof str !== "string"){
    return "Invalid";
    }
    let character = str;
    let spaceRemove = character.split(" ").join("");
    let capitalLatter = spaceRemove.toUpperCase();
    return capitalLatter;
}



// * Problem-3

function  bestTeam( player1, player2 ) {
    if (typeof player1 !== "object" || typeof player2 !== "object") {
        return  "Invalid";
    }
    let team1 = {
        name:player1.name,
        foul:player1.foul,
        cardY:player1.cardY,
        cardR:player1.cardR
    }
        let team2 = {
        name:player2.name,
        foul:player2.foul,
        cardY:player2.cardY,
        cardR:player2.cardR
    }
    let team1RulesBreak = team1.foul + team1.cardY + team1.cardR;
    let team2RulesBreak = team2.foul + team2.cardY + team2.cardR;
    
    if (team1RulesBreak < team2RulesBreak) {
        return player1.name;
    }
    if (team1RulesBreak > team2RulesBreak) {
        return player2.name;
    }
    if (team1RulesBreak === team2RulesBreak) {
        return "Tie";
    }
}



// * Problem-4

function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1) !== true || Array.isArray(arr2) !== true){
        return  "Invalid" ;
    } 
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if(arr1[i] !== arr2[i]){
            return false;
        }
    }
    return true;
}



// * Problem-5

function  resultReport(marks) {
    let numbers = marks;

    if(Array.isArray(numbers) !== true){
        return  "Invalid"
    }

    if(numbers.length === 0){
        return {finalScore: 0, pass: 0, fail: 0}
    }

    let sum = 0;
    for (const num of numbers) {
        sum = sum + num;
    }

    let avg = sum / numbers.length;
    let roundAvg = Math.round(avg);

    let passCount = 0;
    for (const num of numbers) {
        if(num >= 40){
            passCount++
        }
    }

    let failCount = 0;
    for (const num of numbers) {
        if(num < 40){
            failCount++
        }
    }
    
    return {finalScore: roundAvg, pass: passCount, fail: failCount}
}












