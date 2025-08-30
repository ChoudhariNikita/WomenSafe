const slider = document.querySelector('.slider');
let currentIndex = 0;

function slideNext() {
  currentIndex++;
  if (currentIndex >= slider.children.length) {
    currentIndex = 0;
  }
  updateSlider();
}

function slidePrev() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = slider.children.length - 1;
  }
  updateSlider();
}

function updateSlider() {
  const translateX = -currentIndex * 100;
  slider.style.transform = `translateX(${translateX}%)`;
}

// You can add buttons or controls for next and previous slides and attach click event listeners to them.
// Example:
document.querySelector('#prev-button').addEventListener('click', slidePrev);
document.querySelector('#next-button').addEventListener('click', slideNext);

// Initially, display the first image
updateSlider();
