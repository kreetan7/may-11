// Simple JavaScript: Palindrome Checker
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function isPalindrome(text) {
  const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

rl.question('Enter text to check: ', (input) => {
  if (!input || !input.trim()) {
    console.log('Please enter some text.');
  } else {
    const result = isPalindrome(input)
      ? 'Yes, it is a palindrome.'
      : 'No, it is not a palindrome.';

    console.log(result);
  }

  rl.close();
});