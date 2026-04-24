function navigateTo(pageId) {
  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  const nextPage = document.getElementById(pageId);
  if (nextPage) {
    nextPage.classList.add('active');
  }
}

// VERY IMPORTANT (makes it callable from HTML)
window.navigateTo = navigateTo;