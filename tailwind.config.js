document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".main-header");

  // Изменение прозрачности шапки при скролле
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    } else {
      header.style.boxShadow = "none";
    }
  });

  // Анимация для "Trending Items"
  const trendingItems = document.querySelectorAll(".trending-item");
  trendingItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      item.style.color = "#166534";
    });
    item.addEventListener("mouseleave", () => {
      item.style.color = "#333";
    });
  });
});
