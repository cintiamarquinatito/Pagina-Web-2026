(function () {
  // Limpia la URL solo si se abre con servidor (Live Server / GitHub Pages)
  if (window.location.protocol.startsWith('http')) {
    let rutaActual = window.location.pathname;

    if (rutaActual.endsWith('/index.html')) {
      rutaActual = rutaActual.replace(/\/index\.html$/, '/');
    } else {
      rutaActual = rutaActual
        .replace(/\/page\//, '/')
        .replace(/\.html$/, '');
    }

    if (rutaActual !== window.location.pathname) {
      window.history.replaceState(null, '', rutaActual + window.location.hash);
    }
  }

  // Arregla los clics del menú sin importar si estás en index o dentro de /page/
  document.addEventListener('click', function (e) {
    const enlace = e.target.closest('a');
    if (!enlace) return;

    const href = enlace.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) return;

    e.preventDefault();

    // Detecta si la ruta real original tenía "/page/" o no
    const urlReal = document.baseURI;
    const estaEnPage = urlReal.includes('/page/');
    const prefijoRaiz = estaEnPage ? '../' : '';

    if (href.includes('index.html')) {
      window.location.href = prefijoRaiz + 'index.html';
    } else if (href.includes('catalogo.html')) {
      window.location.href = prefijoRaiz + 'page/catalogo.html';
    } else if (href.includes('contactame.html')) {
      window.location.href = prefijoRaiz + 'page/contactame.html';
    }
  });
})();