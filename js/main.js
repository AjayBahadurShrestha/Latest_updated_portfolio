const $ = s => document.querySelector(s);
const IMG = { net: "assets/images/network-design.jpg", ctf: "assets/images/ctf-2026.jpg" };
const TT = { net: "Company branch network design", ctf: "LBEF CTF Competition 2026 · third position" };

document.querySelectorAll("[data-open]").forEach(card => {
  card.addEventListener("click", () => {
    const key = card.dataset.open;
    if (TT[key]) {
      $("#big").src = IMG[key];
      $("#big").alt = TT[key];
      $("#big").classList.toggle("pan", key === "net");
      $("#it").textContent = TT[key];
      $("#d-img").showModal();
      return;
    }
    $("#d-" + key).showModal();
    if (key === "ecome") {
      const frame = $("#fr");
      if (!frame.getAttribute("src")) frame.src = frame.dataset.src;
    }
  });
});

document.querySelectorAll("[data-close]").forEach(btn =>
  btn.addEventListener("click", () => btn.closest("dialog").close()));
document.querySelectorAll("dialog").forEach(d =>
  d.addEventListener("click", e => { if (e.target === d) d.close(); }));
