if ('IntersectionObserver' in window &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.dataset.reveal = 'visible';
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -16px' });

  for (const chart of document.querySelectorAll('.veyra-chart')) {
    chart.dataset.reveal = 'pending';
    observer.observe(chart);
  }
}
