// MIRROR CORRIDOR

var N = parseInt(prompt("enter N:"));
var K = parseInt(prompt("enter K:"));
var found = -1;
function isPalindrome(num){
    var str = num.toString();
    var rev = str.split("").reverse().join("");
    return str === rev;
}
for(var X = 0; X <= 100000; X++){
    var val = N + X;
    if(val % K === 0 && isPalindrome(val)){
        found = X;
        break;
    }
}
alert(found);
