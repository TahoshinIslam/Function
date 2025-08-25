function isPalindrome(str) {
  let cleanedStr = str.replace(/[^A-Z0-9]/gi, "").toLowerCase();
  let reversedStr = cleanedStr.split("").reverse().join("");
  return cleanedStr === reversedStr;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));
// true
