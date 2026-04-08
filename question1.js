// DIGITAL GATEKEEPER

var L = parseInt(prompt("enter L:"));
var R = parseInt(prompt("enter R:"));
var k = parseInt(prompt("enter K:"));
var count = 0;
function isPrime(n){
    if(n<2)
        return false;
    for(var i = 2; i <= Math.sqrt(n); i++){
        if(n % i === 0)
            return false;
    }
    return true;
}
for(var x = L; x <= R; x++){
    if(x % k == 0 && !x.toString().includes("0")){
        var sum=0;
        var temp=x;
        while(temp > 0){
            sum += temp % 10;
            temp =Math.floor(temp / 10);
        }
        if(isPrime(sum)){
            count++;
        }
    }
}
alert("count = " + count);