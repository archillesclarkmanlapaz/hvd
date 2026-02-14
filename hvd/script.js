// Get references to elements
const cardFront = document.querySelector('.card-front');
const cardInside = document.querySelector('.card-inside');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const responseDiv = document.getElementById('response');
const photoSection = document.getElementById('photo-section');

// Function to "open" the card
cardFront.addEventListener('click', () => {
    cardFront.style.display = 'none'; // Hide the front
    cardInside.classList.remove('hidden');
    cardInside.classList.add('show'); // Animate in the inside
});

// Function to handle "Yes" click
yesBtn.addEventListener('click', () => {
    responseDiv.classList.remove('hidden');
    responseDiv.innerHTML = 'i love youuuuu! <3';
    photoSection.classList.remove('hidden'); // Show the photo gallery
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none'; // Hide buttons
    // Trigger confetti effect
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
});

// Function to handle "No" click (moves the button randomly)
noBtn.addEventListener('click', () => {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    // Generate random position (ensure it stays within bounds)
    const randomX = Math.random() * (viewportWidth - buttonWidth);
    const randomY = Math.random() * (viewportHeight - buttonHeight);

    // Move the button
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
    noBtn.style.zIndex = '1000'; // Ensure it's on top

    // Optional: Add a playful message or limit moves (e.g., after 5 clicks, make it easier)
    // For now, it keeps moving indefinitely until Yes is clicked
});