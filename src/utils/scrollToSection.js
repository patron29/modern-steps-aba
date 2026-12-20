// Scroll to a same-page section by id. index.css makes it smooth, unless the
// visitor asked for less motion. Does nothing when the
// element is not on the current page.
export function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView();
  }
}
