document.addEventListener('DOMContentLoaded', function () {
  var splide = new Splide('.splide', {
    perPage: 1,
    type: 'loop',
    focus: 'center',
    speed: 500, // 사진 전환 시간(ms)
    easing: 'cubic-bezier(0.42, 0, 0.58, 1)',
    perMove: 1,
    pagination: false,
    arrows: false,
    keyboard: 'focused', // 슬라이더 안에 포커스가 있을 때만 ←/→ 키로 이동
    padding: 10, 
    autoWidth: true,
    autoHeight: true,
    gap: '20px'
  });
  
  splide.mount();

  // 2. 내가 만든 이전 버튼 클릭 시
  document.querySelector('.c-my-work__prev').addEventListener('click', function () {
    splide.go('<'); // 이전으로 이동
  });

  // 3. 내가 만든 다음 버튼 클릭 시
  document.querySelector('.c-my-work__next').addEventListener('click', function () {
    splide.go('>'); // 다음으로 이동
  });
});
