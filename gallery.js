(() => {
  const viewer = document.querySelector('#viewer');
  if (!viewer.showModal) return;
  const photos = [...document.querySelectorAll('.photos a')];
  const image = viewer.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    viewer.querySelector('#caption').textContent = `${image.alt} · ${current + 1}/${photos.length}`;
  }
  photos.forEach((photo, index) => photo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.addEventListener('click', event => {
    const step = event.target.dataset.step;
    if (step) show(current + Number(step));
    else if (event.target.matches('button, dialog')) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
})();
