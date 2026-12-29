
// Поиск по услугам (страница catalog.html)
const searchForm = document.querySelector('.search');

if (searchForm) {
  const searchInput = searchForm.querySelector('.search__input');
  const serviceItems = document.querySelectorAll('.services__item');
  const emptyMessage = document.querySelector('.services__empty');

  const filterServices = () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    serviceItems.forEach((item) => {
      const isMatch = item.textContent.toLowerCase().includes(query);

      item.hidden = !isMatch;

      if (isMatch) {
        visibleCount += 1;
      }
    });

    emptyMessage.hidden = visibleCount > 0;
  };

  searchInput.addEventListener('input', filterServices);

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    filterServices();
  });
}

// Для локального файла используем 404.html, для сервера запрашиваем страницу услуги.
if (location.protocol === 'http:' || location.protocol === 'https:') {
  document.querySelectorAll('.service-card__link').forEach((link) => {
    link.href = 'services/' + link.dataset.service + '.html';
  });
}
