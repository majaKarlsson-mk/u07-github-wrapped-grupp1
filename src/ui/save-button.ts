export const saveButton = (onSave: () => void): HTMLButtonElement => {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = "Spara året";

  button.addEventListener("click", () => {
    onSave();
    button.textContent = "Sparat!";
  });

  return button;
};