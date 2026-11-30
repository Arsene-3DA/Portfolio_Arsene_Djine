import { label } from "../labels.js";
export function render() {
  return `<section><h2>${label("Page introuvable")}</h2><p>${label("Cette adresse ne correspond à aucune page du portfolio.")}</p><p><a href="#/accueil">${label("Retour à l’accueil")}</a></p></section>`;
}
