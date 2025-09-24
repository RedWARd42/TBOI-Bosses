function getSlug() {
  // URL like /items/dingle
  const parts = location.pathname.split("/");
  return parts[2] || "";
}

function money(n) { return n === 0 ? "Free" : `$${n.toFixed?.(2) ?? n}`; } // optional helper

async function main() {
  const slug = getSlug();
  const res = await fetch(`/api/items/${slug}`);
  const content = document.getElementById("content");

  if (!res.ok) {
    content.innerHTML = `<h2>Not found</h2><p><a href="/">← Back</a></p>`;
    return;
  }

  const item = await res.json();
  document.title = `${item.name} • TBOI Bosses`;
  content.innerHTML = `
    <article>
      <h1>${item.name}</h1>
      <p>${item.description}</p>
      ${item.image ? `<img src="${item.image}" alt="${item.name}" style="max-width:100%;border-radius:12px">` : ""}
      <p><a href="/">← Back</a></p>
    </article>
  `;
}

main();