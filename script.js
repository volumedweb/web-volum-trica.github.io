(function(){
  var TOTAL = 20;
  var cur = 0;
  var busy = false;

  var slides = document.querySelectorAll('.sl');
  var progress = document.getElementById('progress');
  var counter = document.getElementById('counter');
  
  var fsBtn = document.getElementById('fsBtn');
  var fsIco = document.getElementById('fsIco');
  var themeBtn = document.getElementById('themeBtn');
  var themeIco = document.getElementById('themeIco');
  var pvBtn = document.getElementById('pv');
  var nxBtn = document.getElementById('nx');
  
  var menuBtn = document.getElementById('menuBtn');
  var closeMenuBtn = document.getElementById('closeMenuBtn');
  var sidebar = document.getElementById('sidebar');
  var thumbList = document.getElementById('thumbList');
  var wrap = document.getElementById('wrap');

  // ================= MÓDULO: GENERAR MINIATURAS =================
  slides.forEach(function(sl, i) {
    var th = document.createElement('div');
    th.className = 'thumb';
    
    var scaleWrap = document.createElement('div');
    scaleWrap.className = 'thumb-scale';
    
    var clone = sl.cloneNode(true);
    clone.className = 'thumb-slide-clone'; 
    
    scaleWrap.appendChild(clone);
    th.appendChild(scaleWrap);
    
    var numLabel = document.createElement('div');
    numLabel.className = 'th-num';
    numLabel.textContent = i + 1;
    th.appendChild(numLabel);
    
    th.addEventListener('click', function(){
      if(i === cur) return; 
      var dir = i > cur ? 'f' : 'b';
      goTo(i, dir);
    });
    
    thumbList.appendChild(th);
  });
  
  var thumbsArr = document.querySelectorAll('.thumb'); 

  // ================= LÓGICA DE NAVEGACIÓN Y UI =================
  function ui(){
    var pct = ((cur+1)/TOTAL)*100;
    progress.style.width = pct+'%';
    counter.textContent = (cur+1)+' / '+TOTAL;
    pvBtn.classList.toggle('off', cur===0);
    nxBtn.classList.toggle('off', cur===TOTAL-1);

    thumbsArr.forEach(function(th, i) {
      if(i === cur) {
        th.classList.add('act');
        th.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        th.classList.remove('act');
      }
    });
  }

  function goTo(idx, dir){
    if(busy || idx===cur || idx<0 || idx>=TOTAL) return;
    busy = true;
    var old = slides[cur];
    var nw  = slides[idx];

    nw.classList.remove('act','out-l','in-r','in-l');
    nw.classList.add(dir==='f' ? 'in-r' : 'in-l');
    void nw.offsetWidth; 

    old.classList.remove('act');
    old.classList.add('out-l');
    nw.classList.remove('in-r','in-l');
    nw.classList.add('act');

    cur = idx;
    ui();

    setTimeout(function(){
      old.classList.remove('out-l','in-r','in-l','act');
      busy = false;
    }, 600);
  }

  function next(){ goTo(cur+1,'f'); }
  function prev(){ goTo(cur-1,'b'); }

  // ================= TECLADO =================
  document.addEventListener('keydown', function(e){
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();next();}
    else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();prev();}
    else if(e.key===' '){e.preventDefault();next();}
    else if(e.key==='f'||e.key==='F'){toggleFS();}
  });
  nxBtn.addEventListener('click', function(){ next(); });
  pvBtn.addEventListener('click', function(){ prev(); });

  // ================= MENÚ LATERAL =================
  menuBtn.classList.add('top-btn'); 
  menuBtn.addEventListener('click', function(){
    sidebar.classList.toggle('open');
  });
  closeMenuBtn.addEventListener('click', function(){
    sidebar.classList.remove('open');
  });

  // ================= MODO OSCURO / BLANCO (MODIFICADO) =================
  themeBtn.classList.add('top-btn');
  function toggleTheme(){
    // AHORA aplicamos la clase light-mode al BODY en lugar del WRAP
    document.body.classList.toggle('light-mode');
    var isLight = document.body.classList.contains('light-mode');
    
    if(isLight){
      themeIco.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
      themeBtn.title = "Cambiar a modo oscuro (Enter / Click)";
    } else {
      themeIco.innerHTML = '<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>';
      themeBtn.title = "Cambiar a modo claro (Enter / Click)";
    }
  }

  themeBtn.addEventListener('click', function(e){ e.preventDefault(); toggleTheme(); });
  themeBtn.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); toggleTheme(); }
  });

  // ================= PANTALLA COMPLETA =================
  fsBtn.classList.add('top-btn');
  function toggleFS(){
    if(!document.fullscreenElement && !document.webkitFullscreenElement && !document.mozFullScreenElement){
      if(wrap.requestFullscreen){ wrap.requestFullscreen(); }
      else if(wrap.webkitRequestFullscreen){ wrap.webkitRequestFullscreen(); }
      else if(wrap.mozRequestFullScreen){ wrap.mozRequestFullScreen(); }
    } else {
      if(document.exitFullscreen){ document.exitFullscreen(); }
      else if(document.webkitExitFullscreen){ document.webkitExitFullscreen(); }
      else if(document.mozCancelFullScreen){ document.mozCancelFullScreen(); }
    }
  }

  function updateFsIcon(){
    var isFs = !!(document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement);
    if(isFs){
      fsIco.innerHTML='<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>';
      fsBtn.title='Salir de pantalla completa (F)';
    } else {
      fsIco.innerHTML='<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>';
      fsBtn.title='Pantalla completa (F)';
    }
  }

  document.addEventListener('fullscreenchange', updateFsIcon);
  document.addEventListener('webkitfullscreenchange', updateFsIcon);
  document.addEventListener('mozfullscreenchange', updateFsIcon);
  fsBtn.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); toggleFS(); });

  // ================= GESTOS DE TOUCH Y RATÓN =================
  var tx=0, ty=0;
  document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY;},{passive:true});
  document.addEventListener('touchend',function(e){
    var dx=e.changedTouches[0].clientX-tx;
    var dy=e.changedTouches[0].clientY-ty;
    if(sidebar.classList.contains('open')) return;
    if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>40){ dx<0?next():prev(); }
  },{passive:true});

  var wt=null;
  document.addEventListener('wheel',function(e){
    if(e.target.closest('#sidebar')) return;
    if(wt) return;
    if(Math.abs(e.deltaY)>25){ e.deltaY>0?next():prev(); wt=setTimeout(function(){wt=null;},700); }
  },{passive:true});

  ui();
})();