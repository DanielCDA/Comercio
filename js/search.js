document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#search-form");
  const input = document.querySelector("#product-search");
  const cards = Array.from(document.querySelectorAll(".product-card"));
  const empty = document.querySelector("#no-results");
  if (!form || !input || !cards.length) return;

  const filter = () => {
    const query = input.value.trim().toLocaleLowerCase("pt-PT");
    let count = 0;
    cards.forEach((card) => {
      const content = (card.dataset.search + " " + card.textContent).toLocaleLowerCase("pt-PT");
      const visible = content.includes(query);
      card.hidden = !visible;
      if (visible) count += 1;
    });
    document.querySelectorAll(".collection-section").forEach((section) => {
      section.hidden = !section.querySelector(".product-card:not([hidden])");
    });
    if (empty) empty.hidden = count > 0;
  };
  form.addEventListener("submit", (event) => { event.preventDefault(); filter(); document.querySelector("#homem")?.scrollIntoView({behavior:"smooth"}); });
  input.addEventListener("input", filter);
  input.addEventListener("search", filter);
});