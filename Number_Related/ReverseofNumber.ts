let n: number = 12345;
let rev: number = 0;
let rem: number;

while (n > 0) {

    rem = n % 10;

    rev = (rev * 10) + rem;

    n = parseInt((n / 10).toString());

}

console.log("Reversed number:", rev);