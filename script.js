const dictionary = {
  programming: [
    "JAVASCRIPT",
    "PYTHON",
    "VARIABLE",
    "FUNCTION",
    "OBJECT",
    "ARRAY",
    "RECURSION",
    "DEBUGGING",
  ],
  animals: [
    "ELEPHANT",
    "KANGAROO",
    "GIRAFFE",
    "ALLIGATOR",
    "ZEBRA",
    "PENGUIN",
    "CROCODILE",
  ],
  countries: [
    "CANADA",
    "INDIA",
    "BRAZIL",
    "GERMANY",
    "AUSTRALIA",
    "JAPAN",
    "NIGERIA",
    "FRANCE",
  ],
  sports: [
    "FOOTBALL",
    "CRICKET",
    "BASKETBALL",
    "TENNIS",
    "VOLLEYBALL",
    "BASEBALL",
    "SWIMMING",
  ],
  food: [
    "PIZZA",
    "BURGER",
    "SUSHI",
    "CHOCOLATE",
    "PASTA",
    "TACO",
    "BIRYANI",
    "PANCAKE",
  ],
}

let secretWord = ""
let guessedLetters = new Set()
let wrongGuesses = 0
const maxWrong = 6

function pickRandomWord() {
  const categories = Object.keys(dictionary)
  const randomCategory =
    categories[Math.floor(Math.random() * categories.length)]
  const wordList = dictionary[randomCategory]
  const randomWord = wordList[Math.floor(Math.random() * wordList.length)]

  document.getElementById("category").textContent =
    `Category: ${randomCategory.toUpperCase()}`
  return randomWord
}

function updateWordDisplay() {
  const display = secretWord
    .split("")
    .map((letter) => (guessedLetters.has(letter) ? letter : "_"))
    .join(" ")
  document.getElementById("word").textContent = display
}

function guess() {
  const input = document.getElementById("guessInput")
  const letter = input.value.toUpperCase()
  input.value = ""

  if (!letter.match(/^[A-Z]$/)) {
    alert("Enter a single letter (A-Z).")
    return
  }

  if (guessedLetters.has(letter)) {
    alert("You already guessed that letter.")
    return
  }

  guessedLetters.add(letter)

  if (!secretWord.includes(letter)) {
    wrongGuesses++
    document.getElementById("wrongCount").textContent = wrongGuesses
  }

  updateWordDisplay()
  checkGameStatus()
}

function checkGameStatus() {
  const allGuessed = secretWord
    .split("")
    .every((letter) => guessedLetters.has(letter))

  if (allGuessed) {
    document.getElementById("message").textContent =
      `🎉 You Win! The word was "${secretWord}"`
    disableInput()
  } else if (wrongGuesses >= maxWrong) {
    document.getElementById("message").textContent =
      `😞 You Lost! The word was "${secretWord}"`
    disableInput()
  }
}

function disableInput() {
  document.getElementById("guessInput").disabled = true
  document.getElementById("guessBtn").disabled = true
}

function initGame() {
  secretWord = pickRandomWord()
  guessedLetters = new Set()
  wrongGuesses = 0
  document.getElementById("wrongCount").textContent = wrongGuesses
  document.getElementById("message").textContent = ""
  document.getElementById("guessInput").disabled = false
  document.getElementById("guessBtn").disabled = false
  updateWordDisplay()
}

// Start the game on load
window.onload = initGame
