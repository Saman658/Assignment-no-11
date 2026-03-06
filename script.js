// Shopping Discount

let price = 3000;
let finalPrice;

if (price > 3000) {
    finalPrice = price - (price * 0.20);
}
else if (price > 2000) {
    finalPrice = price - (price * 0.10);
}
else{
    finalPrice = price;
}
console.log("Final Price is:" + finalPrice);

// Login Check

let email = "Sana@gmail.com";
let password = "12345";

if (email === "Sana@gmail.com" && password === "12345") {
    console.log ("Login Successful");
}
else {
    console.log("Invalid Email or Password");
}

// Age Vslidation using Ternary

let age = 16;
let result = age >= 18 ? "Allowed" : "Too young";
console.log(result);

// Exam Result

let marks = 65;
if(marks >= 90) {
    console.log("A Grade");
}
else if (marks >= 80) {
    console.log("B Grade");
}
else if (marks >= 60) {
    console.log("C Grade")
}
else {
    console.log("Fail")
}

// Day Checker using Switch

let day = "Friday";
switch (day) {
    case "Monday":
    console.log("Start Working");
    break;

    case "Friday":
        console.log("Almost Weekend");
    break;

    case "Sunday":
        console.log("Holiday");
     break;
     
     default:
        console.log("Normal Day");
}






