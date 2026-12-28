const scroller = document.querySelector("#menuScroller");
const links = [...scroller.querySelectorAll(".menu-link")];

function selectNearestLink() {
  const center = scroller.getBoundingClientRect().top + scroller.clientHeight / 2;
  let nearest = links[0];
  let nearestDistance = Infinity;

  for (const link of links) {
    const bounds = link.getBoundingClientRect();
    const distance = Math.abs(bounds.top + bounds.height / 2 - center);

    if (distance < nearestDistance) {
      nearest = link;
      nearestDistance = distance;
    }
  }

  for (const link of links) {
    if (link === nearest) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function scrollToLink(index) {
  const link = links[Math.max(0, Math.min(index, links.length - 1))];
  const linkBounds = link.getBoundingClientRect();
  const scrollerBounds = scroller.getBoundingClientRect();
  const linkCenter = linkBounds.top - scrollerBounds.top + scroller.scrollTop + linkBounds.height / 2;

  scroller.scrollTo({
    top: linkCenter - scroller.clientHeight / 2,
    behavior: "smooth",
  });
}

scroller.addEventListener("scroll", selectNearestLink, { passive: true });

document.querySelector(".menu-page").addEventListener("wheel", (event) => {
  if (event.ctrlKey) return;

  event.preventDefault();
  const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
    ? 16
    : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
      ? scroller.clientHeight
      : 1;
  scroller.scrollBy({ top: event.deltaY * multiplier, behavior: "auto" });
}, { passive: false });

scroller.addEventListener("keydown", (event) => {
  const selectedIndex = links.findIndex((link) => link.getAttribute("aria-current") === "true");

  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    scrollToLink(selectedIndex + (event.key === "ArrowDown" ? 1 : -1));
  } else if (event.key === "Home" || event.key === "End") {
    event.preventDefault();
    scrollToLink(event.key === "Home" ? 0 : links.length - 1);
  } else if (event.key === "Enter" && event.target === scroller) {
    links[Math.max(selectedIndex, 0)].click();
  }
});

requestAnimationFrame(() => {
  scrollToLink(1);
  selectNearestLink();
});

window.addEventListener("resize", selectNearestLink);
