document.getElementById('year').textContent = new Date().getFullYear();

// Simple reveal on scroll
const observer = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting) e.target.classList.add('reveal');
  });
},{threshold:0.12});

var nodes = document.querySelectorAll('.card, .project');
nodes.forEach(function(el){
  el.style.opacity = 0;
  el.style.transform = 'translateY(8px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// Highlight nav links based on section in view
var navLinks = document.querySelectorAll('.nav a');
var sections = Array.prototype.slice.call(document.querySelectorAll('main section'));

function updateActiveNav(){
  var fromTop = window.scrollY + 120;
  var current = sections.filter(function(section){
    return section.offsetTop <= fromTop;
  }).pop();
  navLinks.forEach(function(link){
    link.classList.remove('active');
    if(current && link.getAttribute('href') === ('#' + current.id)){
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, {passive:true});
window.addEventListener('resize', updateActiveNav);
updateActiveNav();

// Project screenshot modal
var modal = document.createElement('div');
modal.className = 'modal';
modal.id = 'modal';
modal.innerHTML = '<div class="modal-inner" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close">×</button><img id="modal-img" src="" alt=""/></div>';
document.body.appendChild(modal);

document.querySelectorAll('.proj-snap').forEach(function(img){
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', function(){
    var modalImg = document.getElementById('modal-img');
    modalImg.src = img.src;
    modal.classList.add('open');
  });
});

modal.addEventListener('click', function(e){
  if(e.target === modal || e.target.classList.contains('modal-close')){
    modal.classList.remove('open');
    document.getElementById('modal-img').src = '';
  }
});

// Resume print helper: open printable resume in new tab
var resumePrintLink = document.getElementById('resume-print-link');
if(resumePrintLink){
  resumePrintLink.addEventListener('click', function(e){
    e.preventDefault();
    window.open('resume.html?print=1', '_blank');
  });
}

