(() => {
  const tooltip = document.getElementById('map-tip');
  const landmarks = document.querySelectorAll('.map-landmark[data-label]');

  if (!tooltip || landmarks.length === 0) return;

  const showTooltip = (label, x, y) => {
    tooltip.textContent = label;
    tooltip.hidden = false;

    const margin = 12;
    const left = Math.min(x + 14, window.innerWidth - tooltip.offsetWidth - margin);
    const top = Math.min(y + 14, window.innerHeight - tooltip.offsetHeight - margin);
    tooltip.style.left = `${Math.max(margin, left)}px`;
    tooltip.style.top = `${Math.max(margin, top)}px`;
  };

  landmarks.forEach((landmark) => {
    landmark.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') showTooltip(landmark.dataset.label, event.clientX, event.clientY);
    });

    landmark.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse' && !tooltip.hidden) {
        showTooltip(landmark.dataset.label, event.clientX, event.clientY);
      }
    });

    landmark.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'mouse') tooltip.hidden = true;
    });

    landmark.addEventListener('focus', () => {
      const bounds = landmark.getBoundingClientRect();
      showTooltip(landmark.dataset.label, bounds.left, bounds.bottom);
    });

    landmark.addEventListener('blur', () => {
      tooltip.hidden = true;
    });
  });
})();
