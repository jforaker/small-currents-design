(function () {
  try {
    const theme = localStorage.getItem('small-currents-theme');
    if (theme === 'paper' || theme === 'night') {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // Leave the system theme in effect when storage is unavailable.
  }
})();
