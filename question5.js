// SKIPPING NUMBER

var N = parseInt(prompt("enter N:"));
var seed = parseInt(prompt("enter seed:"));
var m = 0;
var sum = 0;
var skip = seed + 2;

while( sum < N){
    m = m + 1;
    if( m % skip !== 0){
        sum += m;
    }
}
alert(m + ", " + sum);
