(function(){
  var en=document.documentElement.lang==='en';
  var T=en?{mal:'Enter a valid email.',tick:'Tick the box so I can write to you.',va:'Sending…',ok:'You are in. Check your inbox over the next few days.',no:'That did not work. Please try again.',copia:'Copied',nc:'Select the text to copy it'}
          :{mal:'Escribe un email válido.',tick:'Marca la casilla para que pueda escribirte.',va:'Enviando…',ok:'¡Dentro! Mira tu correo en los próximos días.',no:'No se ha podido completar. Inténtalo de nuevo.',copia:'Copiado',nc:'Selecciona el texto para copiarlo'};
  document.querySelectorAll('form.nl-form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var i=f.querySelector('input[name=EMAIL]'),b=f.querySelector('button'),m=f.querySelector('.nl-msg'),v=(i.value||'').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){m.textContent=T.mal;i.focus();return;}
      var c=f.querySelector('input[name=OPT_IN]');if(c&&!c.checked){m.textContent=T.tick;c.focus();return;}
      if(f.dataset.prueba){m.textContent=f.dataset.prueba;return;}
      var t=b.textContent;b.disabled=true;b.textContent=T.va;
      var d=new FormData(f);d.set('EMAIL',v);
      fetch(f.action+'?isAjax=1',{method:'POST',body:d}).then(function(r){return r.json().catch(function(){return{success:r.ok};});}).then(function(r){
        if(r&&r.success){if(f.dataset.gracias){location.href=f.dataset.gracias;return;}f.classList.add('nl-done');m.textContent=T.ok;}
        else m.textContent=(!en&&r&&r.errors&&r.errors.EMAIL)||T.no;
      }).catch(function(){f.submit();}).finally(function(){b.disabled=false;b.textContent=t;});
    });
  });
  document.querySelectorAll('[data-copia]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.textContent,p=document.getElementById(b.dataset.copia).textContent;
      function di(x){b.textContent=x;setTimeout(function(){b.textContent=t;},2200);}
      try{navigator.clipboard.writeText(p).then(function(){di(T.copia);},function(){di(T.nc);});}catch(_){di(T.nc);}
    });
  });
})();
