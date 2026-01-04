let position = 0;
const wrapper = document.querySelector('.slider-wrapper');
const items = document.querySelectorAll('.slider-item');
const itemWidth = 270; // lebar item + gap (pastikan sesuai CSS)
const visibleArea = document.querySelector('.slider-container').offsetWidth;
const totalWidth = items.length * (itemWidth + 20); // total panjang semua item
const maxPosition = -(totalWidth - visibleArea);

document.querySelector('.next').addEventListener('click', () => {
  position -= itemWidth;
  if (position < maxPosition) {
    position = 0; // Loop balik ke awal
  }
  wrapper.style.transform = `translateX(${position}px)`;
});

document.querySelector('.prev').addEventListener('click', () => {
  position += itemWidth;
  if (position > 0) {
    position = maxPosition; // Loop ke paling akhir
  }
  wrapper.style.transform = `translateX(${position}px)`;
});

