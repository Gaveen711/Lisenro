export function setupAfterword() {
  const reviews = document.querySelectorAll('#review-quotes figure');
  const pager = document.querySelector('.review-pager');
  const [previous, next] = pager.querySelectorAll('button');
  const count = pager.querySelector('span');
  let current = 0;

  function showReview(step) {
    reviews[current].setAttribute('aria-hidden', 'true');
    current = (current + step + reviews.length) % reviews.length;
    reviews[current].removeAttribute('aria-hidden');
    count.textContent = `${current + 1} / ${reviews.length}`;
  }

  previous.addEventListener('click', () => showReview(-1));
  next.addEventListener('click', () => showReview(1));
}
