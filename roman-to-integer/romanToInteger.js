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
    if(romanNumber in romanToIntegerMapping)
        return romanToIntegerMapping[romanNumber];

    let integer = romanToIntegerMapping[romanNumber[0]];
    let pointer = 1;
    let batch = integer;

    while(pointer < romanNumber.length) {
        if(romanToIntegerMapping[romanNumber[pointer - 1]] < romanToIntegerMapping[romanNumber[pointer]])
            batch = (romanToIntegerMapping[romanNumber[pointer]] - batch);
        else
            batch = batch + romanToIntegerMapping[romanNumber[pointer]];
        pointer++;
    }

    return batch;
};

const testRomanToInteger = () => {
    console.log("I", romanToInteger("I"), romanToInteger("I") === 1);
    console.log("X", romanToInteger("X"), romanToInteger("X") === 10);
    console.log("C", romanToInteger("C"), romanToInteger("C") === 100);
    console.log("II", romanToInteger("II"), romanToInteger("II") === 2);
    console.log("III", romanToInteger("III"), romanToInteger("III") === 3);
    console.log("IV", romanToInteger("IV"), romanToInteger("IV") === 4);
    console.log("VI", romanToInteger("VI"), romanToInteger("VI") === 6);
    console.log("VII", romanToInteger("VII"), romanToInteger("VII") === 7);
    console.log("VIII", romanToInteger("VIII"), romanToInteger("VIII") === 8);
    console.log("IX", romanToInteger("IX"), romanToInteger("IX") === 9);
    console.log("LVIII", romanToInteger("LVIII"), romanToInteger("LVIII") === 58);
    console.log("MCMXCIV", romanToInteger("MCMXCIV"), romanToInteger("MCMXCIV") === 1994);
};

testRomanToInteger();
