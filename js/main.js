// 1. Find elements in the HTML using their id (#)
const landing = document.querySelector('#landing');
const surprise = document.querySelector('#surprise');

// 2. Show one screen and hide the other
function showScreen(screen) {
  landing.hidden = screen !== landing;
  surprise.hidden = screen !== surprise;
}

// 3. Run a function when a button is clicked. () => is a short function
document.querySelector('#discover').addEventListener('click', () => showScreen(surprise));
document.querySelector('#back').addEventListener('click', () => showScreen(landing));

// 4. Create 80 stars with random position, size and timing
const sky = document.querySelector('#stars');
for (let i = 0; i < 80; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  const size = Math.random() * 2 + 1;           // 1 to 3 pixels
  star.style.width = star.style.height = `${size}px`;  // backticks insert values
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  sky.append(star);
}
