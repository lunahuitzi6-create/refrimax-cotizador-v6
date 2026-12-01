'use strict';
const home=document.getElementById('home'), quoteModule=document.getElementById('quoteModule');
function navigate(open){home.hidden=open;quoteModule.hidden=!open;window.scrollTo(0,0)}
document.getElementById('openQuotes').onclick=()=>navigate(true);
document.getElementById('goHome').onclick=()=>navigate(false);
document.getElementById('print').onclick=()=>{update();const paper=document.getElementById('paper');const footer=paper.querySelector('.thanks');if(footer.getBoundingClientRect().bottom>paper.getBoundingClientRect().bottom-10||paper.scrollHeight>paper.clientHeight+1){alert('La cotización excede el espacio de una hoja carta. Reduce las notas o divide los conceptos antes de exportar.');return;}window.print();};
