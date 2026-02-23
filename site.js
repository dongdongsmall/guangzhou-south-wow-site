(() => {
  const links=[...document.querySelectorAll('.toc a[href^="#"]')];
  links.forEach(a=>a.addEventListener('click',()=>{
    if (window.innerWidth<901) setTimeout(()=>window.scrollBy({top:-8,behavior:'smooth'}),220)
  }));
})();
