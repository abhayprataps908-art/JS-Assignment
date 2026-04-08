// FARE CALCULATOR

var base = parseInt(prompt("enter base:"));
var distance = parseInt(prompt("enter distance:"));
var minutesLate = parseInt(prompt("enter minutesLate:"));
var seed = parseInt(prompt("enter seed:"));
var fare = base + 7 * distance;
if( minutesLate > 15){
    fare += 20;
}
if( distance > 10){
    fare += Math.floor(fare * 0.1);
}
if(seed % 2 === 1){
    fare -= seed;
}
else{
    fare += seed;
}
fare = Math.ceil(fare / 5) * 5;
alert("Final fare = " + fare);
