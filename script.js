window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
      nav.style.opacity = '1';
    } else {
      nav.style.opacity = '0';
    }
  });

const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
        if (entry.isIntersecting){
            entry.target.classList.add('active')
        }
    });
});

fadeElements.forEach(function(e1){
    observer.observe(e1);
})

const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');

hamburger.addEventListener('click', function(){
  navList.classList.toggle('open');
})