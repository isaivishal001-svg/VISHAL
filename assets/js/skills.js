/**
 * Skills Filtering & Search Module
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.skills-tabs .tab-btn');
  const skillCards = document.querySelectorAll('.skills-grid .skill-card');
  const searchInput = document.getElementById('skills-search');

  let currentCategory = 'all';
  let searchQuery = '';

  function filterSkills() {
    skillCards.forEach((card) => {
      const category = card.getAttribute('data-category') || '';
      const skillName = (card.querySelector('.skill-name')?.textContent || '').toLowerCase();

      const matchesCategory = currentCategory === 'all' || category.toLowerCase() === currentCategory.toLowerCase();
      const matchesSearch = !searchQuery || skillName.includes(searchQuery.toLowerCase());

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 20);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
          if (!matchesCategory || !matchesSearch) {
            card.style.display = 'none';
          }
        }, 150);
      }
    });
  }

  // Category Tab clicks
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category') || 'all';
      filterSkills();
    });
  });

  // Search input typing
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      filterSkills();
    });
  }
});
