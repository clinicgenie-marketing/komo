// The eight KOMO colours (src/styles/palette-komo8.css) are on trial on the
// homepage. ?colours=komo8 previews them on any page; ?colours=current shows
// the earlier colours.
const choice = new URLSearchParams(window.location.search).get("colours");
if (choice === "komo8") document.documentElement.dataset.colours = "komo8";
else if (choice === "current") delete document.documentElement.dataset.colours;
