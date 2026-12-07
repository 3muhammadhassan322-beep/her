// Main envelope opening, closing and petal animations are made with CSS.
// This tiny script only lets the Escape key close the letter.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const toggle = document.getElementById('letter-toggle');
    if (toggle) toggle.checked = false;
  }
});
