export function starsHTML(stars) {
  let starsHTML = "";

  for (let i = 1; i <= stars; i++) {
    starsHTML += `<img src="../public/images/icons8_star_filled.png">`;
  }

  for (let i = stars + 1; i <= 5; i++) {
    starsHTML += `<img src="../public/images/icons8_star.png">`;
  }

  return starsHTML;
}