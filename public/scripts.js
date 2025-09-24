document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector(".card-container");
  if (!container) return;

  const res = await fetch("/api/items");
  const items = await res.json();

  container.innerHTML = items.map(i => `
    <article class="card">
      <h3>${i.name}</h3>
      <p>${i.description}</p>
      <a href="/items/${i.slug}" role="button">More Info</a>
      ${i.image ? `<img src="${i.image}" alt="${i.name}">` : ""}
    </article>
  `).join("");
});