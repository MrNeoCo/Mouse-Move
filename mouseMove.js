console.log(window);

window.addEventListener('mousemove', function(event){
  console.log(event.clientX, event.clientY);
})

const circle = document.querySelector('.circle');

window.addEventListener('mousemove', function(event){
  circle.style.left = event.clientX+ 'px';
  circle.style.top = event.clientY + 'px';
});