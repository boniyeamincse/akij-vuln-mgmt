/ Make the tiles clickable and keyboard-accessible
(function () {
  function openLink(url) {
    // Open in a new tab
    window.open(url, '_blank');
  }

  document.querySelectorAll('.tile[role="link"]').forEach((tile) => {
    const url = tile.getAttribute("data-href");
    tile.addEventListener("click", () => openLink(url));
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLink(url);
      }
    });
  });
})();