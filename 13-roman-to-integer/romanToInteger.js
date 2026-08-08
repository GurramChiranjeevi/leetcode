const romanToIntegerMapping = {
    "I": 1,
    "V": 5,
    "X": 10,
    "L": 50,
    "C": 100,
    "D": 500,
    "M": 1000,
};

const romanToInteger = (romanNumber) => {
    if (romanNumber in romanToIntegerMapping) {
        return romanToIntegerMapping[romanNumber];
    }
    let sum = 0;

    for(let i = 0; i < romanNumber.length; i++) {
        if(romanToIntegerMapping[romanNumber.at(i)] < romanToIntegerMapping[romanNumber.at(i + 1)]) {
            sum = sum - romanToIntegerMapping[romanNumber.at(i)];
        } else {
            sum = sum + romanToIntegerMapping[romanNumber.at(i)];
        }
    }

    return sum;
};

const testRomanToInteger = () => {
    console.log("I", romanToInteger("I"), romanToInteger("I") === 1);
    console.log("II", romanToInteger("II"), romanToInteger("II") === 2);
    console.log("III", romanToInteger("III"), romanToInteger("III") === 3);
    console.log("IV", romanToInteger("IV"), romanToInteger("IV") === 4);
    console.log("VI", romanToInteger("VI"), romanToInteger("VI") === 6);
    console.log("VII", romanToInteger("VII"), romanToInteger("VII") === 7);
    console.log("VIII", romanToInteger("VIII"), romanToInteger("VIII") === 8);
    console.log("X", romanToInteger("X"), romanToInteger("X") === 10);
    console.log("XI", romanToInteger("XI"), romanToInteger("XI") === 11);
    console.log("IX", romanToInteger("IX"), romanToInteger("IX") === 9);
    console.log("C", romanToInteger("C"), romanToInteger("C") === 100);
    console.log("LVIII", romanToInteger("LVIII"), romanToInteger("LVIII") === 58);
    console.log("MCMXCIV", romanToInteger("MCMXCIV"), romanToInteger("MCMXCIV") === 1994);
    console.log("MCMXCII", romanToInteger("MCMXCII"), romanToInteger("MCMXCII") === 1992);
};

testRomanToInteger();
