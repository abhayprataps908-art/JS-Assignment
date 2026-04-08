// CONTEST SCORE JUDGE

var a = parseInt(prompt("enter correct answers(a):"));
var b = parseInt(prompt("enter partial answers(b):"));
var c = parseInt(prompt("enter wrong answers(c):"));
var score = 3 * a + b - 2 * c;
if (score < 0){
    score = 0;
}
if(a + b + c > 50){
    score -= 10;
}
var status;
if(score >= 60){
    status = "PASS";
}
else{
    status = "FAIl";
}
alert(score + ", "+ status);
