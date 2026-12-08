const cardsContainer = document.querySelector(".cards-container");

const cards = [...document.querySelectorAll(".card")];
const shuffleCards = shuffle(cards);
cardsContainer.append(...shuffleCards);

for (const card of cards) {
  card.addEventListener("click", (event) => {
    let flippedCards = [...document.querySelectorAll(".card.flipped:not(.correct)")];

    // Already two flipped cards
    if (flippedCards.length === 2) {
      return;
    }
    card.classList.toggle("flipped");

    flippedCards = [...document.querySelectorAll(".card.flipped:not(.correct)")];
    if (flippedCards.length === 2) {
      const firstCard = flippedCards[0];
      const secondCard = flippedCards[1];
      if (firstCard.dataset.pair === secondCard.dataset.pair) {
        setTimeout(() => {
          firstCard.classList.add("correct");
          secondCard.classList.add("correct");
        }, 1000);
      } else {
        setTimeout(() => {
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");
        }, 1000);
      }
    }
  });
}
