document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const track = slider.querySelector("ul");
  const slides = Array.from(track.children);
  const prevButton = slider.querySelector("button.prev");
  const nextButton = slider.querySelector("button.next");

  let current = 0;
  let isMoving = false;

  function slideWidth() {
    return slides[0].getBoundingClientRect().width;
  }

  function updateButtons() {
    prevButton.disabled = current === 0;
    nextButton.disabled = current === slides.length - 1;
  }

  function showSlide(index) {
    if (isMoving) return;
    if (index < 0 || index >= slides.length) return;

    current = index;
    isMoving = true;

    track.style.transition = "transform 700ms ease-in-out";
    track.style.transform =
      `translate3d(-${current * slideWidth()}px, 0, 0)`;

    updateButtons();

    window.setTimeout(() => {
      isMoving = false;
    }, 700);
  }

  prevButton.addEventListener("click", () => showSlide(current - 1));
  nextButton.addEventListener("click", () => showSlide(current + 1));

  window.addEventListener("resize", () => {
    track.style.transition = "none";
    track.style.transform =
      `translate3d(-${current * slideWidth()}px, 0, 0)`;
  });

  updateButtons();
});
