// let name = "Rehan";
// console.log("My name is " + name);

// if (name === "Rehan") {
//     console.log("Hello, Rehan!");
// }

// isTrue = true; 
// isFalse = false;
// // differnet between let and var is that let is block scoped and var is function scoped.


// if (true) {
//     var x = 10;
//     console.log(x);
// }
// console.log(x);


// console.log(4 + "4"); 
// answer = 4 === "4";
// console.log(answer);

// let noValue = null; // not set yet
// noValue = prompt("Enter a value:");

// if (noValue === null) {
//     console.log("The prompt was canceled.");
// } else {
//     console.log(noValue);
// }



// A class of 30: total the quiz marks
let marks = [18, 22, 15, 20, 25];
let total = 0;
for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
}

console.log("Total marks: " + total);
// total is now 100
let n = 3;
while (n > 0) { // repeats
    console.log("Countdown: " + n);
    n--;
}

marks = 33;
if (marks >= 90) {
    console.log("Grade: A");
} else if (marks >= 80) {
    console.log("Grade: B");
}else  {
    console.log("Grade: C");
}

let result = '100' < '16';
console.log("result is: ",result)



// cnic pattern testing using regex


while(true) {
cnic_pattern = /^\d{5}-\d{8}-\d{1}$/;

input_cnic = prompt("Enter your cnic: ");
cnic_pattern.test(input_cnic.trim());
if (cnic_pattern === true) {
    console.log("cnic is valid");
    break;
} else {
    console.log("enter a valid cnic please.")
    
}


}