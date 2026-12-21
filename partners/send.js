// Shared by all three pages: posts a form to the Netlify function. Never blocks the visitor.
window.haniaSend=function(data){
  var p=new URLSearchParams(location.search);
  data.source=[p.get('ref')&&('ref='+p.get('ref')),p.get('utm_source')&&('utm_source='+p.get('utm_source')),p.get('utm_campaign')&&('utm_campaign='+p.get('utm_campaign')),document.referrer&&('from '+document.referrer)].filter(Boolean).join(' | ')||'direct';
  try{return fetch('/api/apply',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),keepalive:true}).catch(function(){});}catch(e){}
};
