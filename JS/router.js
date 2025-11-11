// Router por hash simples
export function parseHash(){
const hash = location.hash || '#/home';
const path = hash.replace('#','');
return path.split('?')[0];
}


export function startRouter(renderCallback){
function handle(){
const path = parseHash();
renderCallback(path);
}


window.addEventListener('hashchange', handle);
window.addEventListener('load', handle);
// initial
handle();
}