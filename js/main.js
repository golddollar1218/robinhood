const CA = "0x79fe86b963255ce884bdcac6388c50a599ba277f";

const TOASTS = [
  "ROBINHOOD approves.",
  "RobinHood Mascot vibes.",
  "Official mascot click.",
  "Going wild on RobinHood.",
  "Mascot status unlocked.",
  "Welcome to RobinHood.",
  "Mascot vibes.",
];

const GALLERY = Array.from({ length: 30 }, (_, i) => {
  const id = 1322290 + i;
  return `img/gallery/file_${id}.webp`;
});

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "absolute";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

function wireCopyButtons() {
  document.querySelectorAll("[data-ca]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-ca") || CA;
      const ok = await copyText(value);
      const original = btn.textContent;
      btn.textContent = ok ? "Copied" : "Failed";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1400);
    });
  });
}

function wireMascot() {
  const btn = document.getElementById("mascot-btn");
  const toast = document.getElementById("mascot-toast");
  if (!btn || !toast) return;

  let toastTimer;

  btn.addEventListener("click", () => {
    btn.classList.add("is-hit");
    window.setTimeout(() => btn.classList.remove("is-hit"), 220);

    const msg = TOASTS[Math.floor(Math.random() * TOASTS.length)];
    toast.hidden = false;
    toast.textContent = msg;
    toast.style.animation = "none";
    void toast.offsetWidth;
    toast.style.animation = "";

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 1600);
  });
}

function buildGallery() {
  const track = document.getElementById("marquee-track");
  if (!track) return;

  const items = [...GALLERY, ...GALLERY];
  const frag = document.createDocumentFragment();

  items.forEach((src, index) => {
    const figure = document.createElement("figure");
    figure.className = "marquee-item";
    const img = document.createElement("img");
    img.src = src;
    img.alt = `ROBINHOOD gallery ${index % GALLERY.length + 1}`;
    img.loading = "lazy";
    img.decoding = "async";
    figure.appendChild(img);
    frag.appendChild(figure);
  });

  track.appendChild(frag);
}

function revealOnScroll() {
  const nodes = document.querySelectorAll(
    ".token, .gallery-head, .community-copy, .community-visual"
  );
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => {
      n.style.opacity = "1";
    });
    return;
  }

  nodes.forEach((n) => {
    n.style.opacity = "0";
    n.style.transform = "translateY(24px)";
    n.style.transition = "opacity 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)";
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  nodes.forEach((n) => io.observe(n));
}

document.addEventListener("DOMContentLoaded", () => {
  wireCopyButtons();
  wireMascot();
  buildGallery();
  revealOnScroll();
});
