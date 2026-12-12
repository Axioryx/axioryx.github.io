const chart = document.querySelector('.veyra-chart');

if (chart && 'IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= 0.35)) {
      chart.dataset.revealed = '';
      observer.disconnect();
    }
  }, { threshold: 0.35 });
  observer.observe(chart);
}
