
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('toggleVideo');
const video = document.getElementById('bgVideo');

function label() {
  toggle.textContent = (video.paused ? 'Play video' : 'Pause video');
}

toggle.addEventListener('click', async () => {
  try {
    if (video.paused) { await video.play(); } else { video.pause(); }
  } catch (e) {
    // Ignore autoplay errors; user gesture will allow play
  } finally {
    label();
  }
});

// Try autoplay once; if blocked, button will show "Play video"
video.play().then(label).catch(label);
