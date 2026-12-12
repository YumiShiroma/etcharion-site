(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const reveal = Array.from(
    document.querySelectorAll(
      ".section-head, .page-head, .page-body > *, .index > div, .tool-row, .gallery figure, .download-row, .legal, .plate, .plate-grid figure",
    ),
  );
  if (!reduce && "IntersectionObserver" in window) {
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 },
    );
    reveal.forEach((item) => {
      item.dataset.reveal = "";
      observer.observe(item);
    });
  }

  const box = document.querySelector(".lightbox");
  const shots = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (box && shots.length) {
    const image = box.querySelector("img");
    const cap = box.querySelector(".cap");
    const close = () => {
      box.classList.remove("open");
      if (image) image.removeAttribute("src");
      document.body.style.overflow = "";
    };
    shots.forEach((shot) => {
      shot.addEventListener("click", (event) => {
        event.preventDefault();
        if (image) {
          image.src = shot.dataset.full || shot.getAttribute("href") || "";
          image.alt = shot.dataset.caption || "";
        }
        if (cap) cap.textContent = shot.dataset.caption || "";
        box.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    box.addEventListener("click", (event) => {
      if (event.target === box || event.target.classList.contains("close")) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }
})();
