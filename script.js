function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}
function openFirstProject() {
  setTimeout(() => {
    openModal(1); // opens first project modal
  }, 500);
}
const totalProjects = 5;

function navigateProject(current, direction) {
  closeModal(current);

  let next = current + direction;

  if (next < 1) next = totalProjects;
  if (next > totalProjects) next = 1;

  openModal(next);
}

