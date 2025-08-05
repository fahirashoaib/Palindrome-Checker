let input = document.getElementById("text-input");
let button = document.getElementById("check-btn");
let result = document.getElementById("result");

button.addEventListener("click", checkIfEmpty)

function isPalindrome() {
    let str = input.value;
    let myStr = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();


    let newStr = myStr.split('').reverse().join('');
    if (myStr === newStr) {
        result.textContent = `${str} is a palindrome`;
    } else {
        result.textContent = `${str} is not a palindrome`;
    }

    input.value = ""; // Optional: remove this if you don't want to clear input after every check
}


function checkIfEmpty() {
    let str = input.value;
    if (str === "") {
        alert("Please input a value")
    }
    else {
        isPalindrome()
    }
}