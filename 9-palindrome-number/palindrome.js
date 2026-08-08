const reverse = (element) => {
    let reversedNumber = 0;
    while(element > 0) {
        let lastDigit = element % 10;
        reversedNumber = (reversedNumber * 10) + lastDigit;
        element = Math.floor(element/10);
    }
    return reversedNumber;
}

const palindrome = (element) => {
    if(element < 0) 
        return false;
    if(element < 10) 
        return true;
    const reversedNumber = reverse(element);
    return reversedNumber === element;
}

const testPalindrome = () => {
    console.log(-2, palindrome(-2) === false);
    console.log(1, palindrome(1) === true);
    console.log(2, palindrome(2) === true);
    console.log(0, palindrome(0) === true);
    console.log(10, palindrome(10) === false);
    console.log(11, palindrome(11) === true);
    console.log(12, palindrome(12) === false);
    console.log(99, palindrome(99) === true);
    console.log(101, palindrome(101) === true);
    console.log(111, palindrome(111) === true);
    console.log(121, palindrome(121) === true);
}

const main = () => {
    testPalindrome();
}

main();