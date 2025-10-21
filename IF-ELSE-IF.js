const prompt = require('prompt-sync')();
// Write an IF-ELSE-IF statement to classify temperature

// Temperature Classification

let TCtemp = prompt("What is the temperature? ");

if(TCtemp > 29){
    console.log("Hot");
}
else if(TCtemp > 19){
    console.log("Warm");
}
else if(TCtemp > 9){
    console.log("Cool");
}
else{
    console.log("Cold");
}

// Day of the Week

let DWday = prompt("Pick a number 1-7 ");

if(DWday <= 1){
    console.log("Monday");
}
else if(DWday <= 2){
    console.log("Tuesday");
}
else if(DWday <= 3){
    console.log("Wednesday");
}
else if(DWday <= 4){
    console.log("Thursday");
}
else if(DWday <= 5){
    console.log("Friday");
}
else if(DWday <= 6){
    console.log("Saturday");
}
else if(DWday <= 7){
    console.log("Sunday");
}
else{
    console.log("Invalid day");
}

// Age Group Classification

let ADCage = prompt("What age are you? ");

if(ADCage < 13){
    console.log("Child");
}
else if(ADCage < 20){
    console.log("Teenager");
}
else if(ADCage < 60){
    console.log("Adult");
}
else{
    console.log("Senior");
}

// BMI Category

let BMI = prompt("What ais your BMI value? ");

if(BMI <= 18.4){
    console.log("Underweight");
}
else if(BMI <= 24.9){
    console.log("Normal Weight");
}
else if(BMI <= 29.9){
    console.log("Overweight");
}
else{
    console.log("Obese");
}

// Traffic Light System

let TLS = prompt("light system? ");

if(TLS === "red"){
    console.log("stop");
}
else if(TLS === "yellow"){
    console.log("Slow Down");
}
else if(TLS === "green"){
    console.log("Go");
}
else{
    console.log("Invalid light color");
}

// Season Detector

let sd = parseInt(prompt("Pick a month based on it's number "));

if(sd === 12 || sd === 1 || sd === 2){
    console.log("Winter");
}
else if( sd === 3 || sd === 4 || sd === 5){
    console.log("Spring");
}
else if(sd === 6 || sd === 7 || sd === 8 ){
    console.log("Summer");
}
else if(sd === 9 || sd === 10 || sd === 11 ){
    console.log("Fall");
}
else{
    console.log("Invalid number");
}

// Water State Classifier

let wsc = parseInt(prompt("How hot/cold is the water "));

if(wsc <= -1){
    console.log("Soild");
}
else if(wsc <= 99){
    console.log("liquid");
}
else{
    console.log("steam");
}

// Income Tax Calculator

let itc = parseInt(prompt("How much is your income? "));

if(itc <= 10000){
    console.log("0% tax");
}
else if(itc <= 30000){
    console.log("10% tax");
}
else if(itc <= 60000){
    console.log("20% tax");
}
else if(itc <= 100000){
    console.log("30% tax");
}
else{
    console.log("40% tax");
}

// Blood Pressure Classification

let bpc = parseInt(prompt("How much is your systolic? "));
let bpc1 = parseInt(prompt("How much is your diastolic? "));

if(bpc <= 120 && bpc1 <= 80 ){
    console.log("Normal");
}
else if(bpc >= 120 && bpc <=129 && bpc1 <= 80){
    console.log("Elevated");
}
else if(bpc >= 130 && bpc <= 139 || bpc1 >= 80 && bpc1 <= 89){
    console.log("High BP Stage 1");
}
else if(bpc >= 140  && bpc <= 180 || bpc1 >= 90 && bpc <= 120 ){
    console.log("High BP Stage 2");
}
else{
    console.log("Hypertensive Crisis");
}

// Credit Score Rating

let csr1 = parseInt(prompt("What is your credit rating? "));

if(csr1>= 800 && csr1<=850){
    console.log("Exceptional - Best rates available");
}
else if(csr1>= 740 && csr1 <=799){
    console.log("Very Good - Better than average");
}
else if(csr1>= 670 && csr1 <=739){
    console.log("Good - Near or above average");
}
else if(csr1>= 580 && csr1 <= 669){
    console.log("Fair - Below average");
}
else if(csr1>= 300 && csr1 <=579){
    console.log("Poor - Credit may be denied");
}
else{
    console.log("Invalid, outside 300-850 range");
}