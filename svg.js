// Gắn hai SVG trực quan vào từng thẻ thiên tai trong #hazards-grid
(function mountHazardVisuals() {
  const visualMap = {
    frost: document.getElementById("svg-visual-frost"),
    drought: document.getElementById("svg-visual-drought")
  };

  Object.entries(visualMap).forEach(([key, svgEl]) => {
    const card = document.querySelector(`.hazard-card[data-h="${key}"]`);
    const slot = card && card.querySelector(".hazard-svg");
    if (!svgEl || !slot) return;
    svgEl.removeAttribute("id");
    slot.innerHTML = "";
    slot.appendChild(svgEl);
  });
})();
