const tweetInput = document.getElementById("tweetInput");
const charCount = document.getElementById("charCount");
const tweetBtn = document.getElementById("tweetBtn");

// Optional: set sample tweet time to "now" so it looks real
const sampleTime = document.getElementById("sampleTime");

const MAX = 160;

function formatNow() {
  const now = new Date();
  const date = now.toLocaleDateString([], { month: "short", day: "numeric" });
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return `${date} · ${time}`;
}

/*
  Validate user's input
  - Enforce 160 char limit
  - If exceeded, disable the button
  - Label shows clear message about the 160 char limit
 */
function validateTweet() {
  const len = tweetInput.value.length;

  if (len > MAX) {
    tweetBtn.disabled = true;
    charCount.textContent = `Too many characters! Max is ${MAX}.`;
    return false;
  }

  const isEmpty = tweetInput.value.trim().length === 0;
  tweetBtn.disabled = isEmpty;

  return !isEmpty;
}

/*
   Called every time user types 
   - Updates label showing remaining characters
 */
function updateRemainingCharacters() {
  const remaining = MAX - tweetInput.value.length;

  // If under/at limit, show remaining
  if (remaining >= 0) {
    charCount.textContent = `${remaining} char remaining`;
  }

  // Still run validation
  validateTweet();
}

// Wire it up
tweetInput.addEventListener("input", updateRemainingCharacters);

// Initialize on load
if (sampleTime) sampleTime.textContent = formatNow();
tweetBtn.disabled = true;
updateRemainingCharacters();
