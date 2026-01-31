let cards = document.querySelectorAll(".card");

let squaresCard = document.querySelectorAll(".box1 div");
squaresCard.forEach(square => {
  square.addEventListener("click", () => {
    let color = getComputedStyle(square).backgroundColor;

    cards.forEach(card => {
      card.style.backgroundColor = color;
    });
  });
});

let squaresBody = document.querySelectorAll(".box2 div");
squaresBody.forEach(square => {
  square.addEventListener("click", () => {
    let color = getComputedStyle(square).backgroundColor;
    document.body.style.backgroundColor = color;
  });
});