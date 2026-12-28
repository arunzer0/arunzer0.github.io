// Links the four risk buttons to the matching arrows and markers in the diagram.
{
  document.documentElement.classList.add('js');
  const parts = document.querySelectorAll('.threat [data-r]');
  const show = risk => {
    for (const el of parts) {
      const on = el.dataset.r === risk;
      if (el.matches('button')) el.setAttribute('aria-pressed', on);
      else el.classList.toggle('on', on);
    }
  };
  for (const el of parts) {
    if (el.matches('button, .mark')) el.addEventListener('click', () => show(el.dataset.r));
  }
  show('injection');
}
