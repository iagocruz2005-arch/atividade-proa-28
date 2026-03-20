const filterButtons = document.querySelectorAll(".filter-btn");
const filterableImages = document.querySelectorAll(".image-box");

filterButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    // Muda o botão ativo
    document.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");

    let filterName = e.target.getAttribute("data-name");

    filterableImages.forEach(image => {
      // Se "Todos" ou se a categoria bate
      if (filterName === "all" || image.getAttribute("data-name") === filterName) {
        image.classList.remove("hide");
      } else {
        image.classList.add("hide");
      }
    });
  });
});