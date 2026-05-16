const track = document.querySelector('.carousel-track');

let speed = 0.8; // aumente ou diminua a velocidade aqui
let position = 0;

if (track) {
  const images = Array.from(track.children);

  // duplica todas as imagens para loop perfeito
  images.forEach(img => {
    const clone = img.cloneNode(true);
    track.appendChild(clone);
  });

  function animate() {
    position -= speed;

    if (Math.abs(position) >= track.scrollWidth / 2) {
      position = 0;
    }

    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();
}