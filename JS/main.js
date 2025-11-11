import { startRouter } from './router.js';
import { Views } from './views.js';


const container = document.getElementById('app');


startRouter(async (route)=>{
// route vem no formato '/home' '/cadastro' '/projetos'
await Views.render(route, container);
// foco útil para acessibilidade
container.querySelector('h2')?.focus?.();
});