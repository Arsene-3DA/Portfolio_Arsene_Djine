import { label } from "../labels.js";
import { parcours, formation, profile } from "../data.js";
import { escapeHtml } from "../format.js";
import { sectionHead } from "../blocks.js";

const diplomas = formation.filter((item) => !item.title.includes("SC-200"));
const certification = formation.find((item) => item.title.includes("SC-200"));

function bullets(points) {
  return points?.length ? `<ul>${points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ul>` : "";
}

function rail(items) {
  return `<div class="rail">${items.map((item, index) => `<article data-reveal style="--d:${index}">
    ${item.when ? `<p class="when">${escapeHtml(item.when)}</p>` : ""}
    <h3>${escapeHtml(item.title)}</h3>
    <p>${escapeHtml(item.text || item.detail)}</p>
    ${bullets(item.points)}
    ${(item.groups || []).map(([heading, points]) => `<h4>${escapeHtml(heading)}</h4>${bullets(points)}`).join("")}
    ${item.media ? `<figure><a href="assets/${item.media[0]}.webp"><img loading="lazy" style="max-width:100%;height:auto" src="assets/${item.media[0]}.webp" alt="${escapeHtml(item.media[1])}"></a><figcaption>${escapeHtml(item.media[1])}</figcaption></figure>` : ""}
    ${item.github ? `<a class="link" href="https://github.com/Arsene-3DA/Data_Projet_Warehouse">${label("Projet personnel sur GitHub · Entrepôt de données CRM et ERP")}</a>` : ""}
  </article>`).join("")}</div>`;
}

export function render() {
  return `<section>
    ${sectionHead("05", label("Parcours professionnel"), profile.role)}
    ${rail(parcours)}
  </section>
  <section>
    ${sectionHead("06", label("Formation et certification"))}
    ${rail(diplomas)}
  </section>
  ${certification ? `<section>
    ${sectionHead("07", certification.title, certification.detail)}
    <figure>
      <a href="assets/certification-sc-200.webp"><img loading="lazy" style="max-width:100%;height:auto" src="assets/certification-sc-200.webp" width="797" height="498" alt="${label("Certificat Microsoft SC-200 de Duplex Arsene Djine Dissi")}"></a>
      <figcaption>${label("Obtenue le 24 avril 2026 · Expire le 24 avril 2027")}</figcaption>
    </figure>
  </section>` : ""}`;
}
