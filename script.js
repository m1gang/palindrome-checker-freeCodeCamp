const result = document.getElementById("result");

const normalizeInput = (word) =>
  word.toLowerCase().replace(/[^a-z0-9]/g, "");

const checkIsPalindrome = (value) =>
  value === value.split("").reverse().join("");

const checkInput = () => {
  const inputValue = document.getElementById("text-input").value.trim();

  if (!inputValue) {
    alert("Please input a value");
    return;
  }

  const normalized = normalizeInput(inputValue);
  const isPalindrome = checkIsPalindrome(normalized);

  result.style.display = "block";
  result.innerHTML = `
    <span class='value' style="color: ${isPalindrome ? "#9bf00b" : "red"}">
      ${inputValue}
    </span> ${isPalindrome ? "is a palindrome" : "is not a palindrome"}
  `;
};