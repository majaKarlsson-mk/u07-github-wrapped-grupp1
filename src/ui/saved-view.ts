type SavedRow = {
  login: string;
  total: number;
  savedAt: string;
};

export function renderSaved(
  root: HTMLElement,
  list: SavedRow[],
  onRemove: (login: string) => void,
): void {
  root.replaceChildren();

  const heading = document.createElement("h1");
  heading.textContent = "Sparade år";
  root.append(heading);

  if (list.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Inga sparade år än";
    root.append(message);
    return;
  }

  const ul = document.createElement("ul");

  for (const item of list) {
    const li = document.createElement("li");

    const link = document.createElement("a");
    link.href = `#/u/${encodeURIComponent(item.login)}`;

    const date = new Date(item.savedAt).toLocaleDateString(
      "sv-SE",
      { day: "numeric", month: "short" },
    );

    link.textContent =
      `${item.login} · ${item.total} bidrag · sparad ${date}`;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Ta bort";

    button.addEventListener("click", () => {
      onRemove(item.login);
    });

    li.append(link, button);
    ul.append(li);
  }

  root.append(ul);
}