// Reverse String Function
let asd = "sajid";
let splt = asd.split("").reverse().join("");
console.log(splt)

// Palindrome Check Function(reverse string and compare)
const data = "M adam";
let one = data.replace(/\s+/g, '').toLowerCase();
let one1 = one.split("").reverse().join("");
if (one === one1) {
    console.log("yes");
} else {
    console.log("no");
}

// Count maximum occurring character in a string
let freqMap = {};
let maxChar = '';
let maxCount = 0;
const datas = "abcaabccdfddmmddf";
for(let char of datas){
    freqMap[char] = (freqMap[char]||0)+1
}
for (let item in freqMap) { 
    if (freqMap[item] > maxCount) { 
        maxCount = freqMap[item]; 
        maxChar = item; 
    } 
}
console.log(maxCount)
console.log(maxChar)