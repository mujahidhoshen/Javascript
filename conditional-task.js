// *task-1
let buy = 400;
if (buy > 500){
    console.log('free coke');
    
}
else{
    console.log('coke:30tk');
    
}

// *task2

let weight = 64;
let height = 1.64;
const m = height * height;

let bmi = weight / m;
console.log(bmi.toFixed(1));
if(bmi < 18.5){
    console.log('you are underweight');
}
else if(bmi >= 18.5 && bmi <= 24.9){
        console.log('you are noemal');
    }

else if(bmi >= 25 && bmi <= 29.9){
        console.log('you are overwegiht');
    }
else {
    console.log('you are obese')
}

// *task3

let marks =90;

if(marks >= 90 && marks <= 100){
    console.log('A');
    
}
else if(marks >= 80 && marks <= 89){
    console.log('B');
    
}
else if(marks >= 70 && marks <= 79){
    console.log('C');
    
}
else if(marks >= 60 && marks <= 69){
    console.log('C');
    
}
else{
    console.log('F');
    
}

// *
const x = ""
if(!x.length){
console.log("Hey")
}else{
console.log("Hi")
}


