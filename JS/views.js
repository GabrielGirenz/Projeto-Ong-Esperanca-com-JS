import { Templates } from './templates.js';
import { validateProjectForm } from './validator.js';
import { storage } from './storage.js';


const KEY = 'ong:projetos:v1';


export const Views = {
async render(route, container){
switch(route){
case '/home':
container.innerHTML = Templates.home();
break;


case '/projetos': {
const list = storage.load(KEY) || [];
container.innerHTML = Templates.projetos(list);
break;
}


case '/cadastro': {
container.innerHTML = Templates.cadastro();
// attach form handler
const form = container.querySelector('#form-projeto');
form.addEventListener('submit', (ev)=>{
ev.preventDefault();
const res = validateProjectForm(form);
if(!res.valid) return; // erros já mostrados


const list = storage.load(KEY) || [];
list.push({ nome: res.data.nome.trim(), descricao: res.data.descricao.trim(), contato: res.data.contato.trim() });
storage.save(KEY, list);


// navega para /projetos para ver o resultado
location.hash = '#/projetos';
});
break;
}


default:
container.innerHTML = Templates.home();
break;
}
}
};