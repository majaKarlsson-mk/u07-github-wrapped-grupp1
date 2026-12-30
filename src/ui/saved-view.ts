import { text, link } from "./components";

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
  root.replaceChildren(text("h1", "Sparade år"));

  if (list.length === 0) {
    root.append(
      text("p", "Inga sparade år än"),
      link("Till startsidan", "#/"),
    );
    return;
  }

  const ul = document.createElement("ul");

  for (const item of list) {
    const li = document.createElement("li");

    const date = new Date(item.savedAt).toLocaleDateString(
      "sv-SE",
      { day: "numeric", month: "short" },
    );

    const userLink = link(
      `${item.login} · ${item.total} bidrag · sparad ${date}`,
      `#/u/${encodeURIComponent(item.login)}`,
    );

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Ta bort";

    button.addEventListener("click", () => {
      onRemove(item.login);
    });

    li.append(userLink, button);
    ul.append(li);
  }

  root.append(ul);
}