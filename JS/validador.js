// Validação simples + UX (mostra mensagens inline)
export function validateProjectForm(form){
const data = Object.fromEntries(new FormData(form));
const errors = {};


// nome obrigatório e mínimo
if(!data.nome || data.nome.trim().length < 3) errors.nome = 'O nome deve ter pelo menos 3 caracteres.';


// descrição obrigatória
if(!data.descricao || data.descricao.trim().length < 10) errors.descricao = 'A descrição deve ter ao menos 10 caracteres.';


// contato: validar email simples (se preenchido)
if(data.contato){
const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if(!re.test(data.contato)) errors.contato = 'Email inválido.';
}



form.querySelectorAll('.error-msg').forEach(el=>el.textContent='');
form.querySelectorAll('input,textarea').forEach(el=>el.classList.remove('input-error'));

for(const key in errors){
  const msgEl = form.querySelector(`.error-msg[data-for="${key}"]`);
  const input = form.querySelector(`[name="${key}"]`);
  if(msgEl) msgEl.textContent = errors[key];
  if(input) {
    input.classList.add('input-error');
    input.setAttribute('aria-invalid', 'true');
  }
}
form.querySelectorAll('input,textarea').forEach(el=>{
  if(!errors[el.name]) el.setAttribute('aria-invalid','false');
});
const isValid = Object.keys(errors).length === 0;

if (!isValid) {
  const firstError = form.querySelector('.input-error');
  if (firstError) firstError.focus();
}

return { valid: isValid, errors, data };
}