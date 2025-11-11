// Templates: funções que retornam string HTML
export const Templates = {
home(){
return `
<section>
<h2>Bem-vindo(a) à ONG Esperança</h2>
<p class="hint">Aplicação exemplo com SPA, templates e validação.</p>
</section>
`;
},


projetos(list = []){
const items = list.map((p, i)=>`<div class="card"><strong>${p.nome}</strong><p>${p.descricao}</p><small>Contato: ${p.contato}</small></div>`).join('') || '<p>Nenhum projeto cadastrado.</p>';
return `
<section>
<h2>Projetos</h2>
${items}
</section>
`;
},


cadastro(data = {}){
return `
<section>
<h2>Cadastro de Projeto</h2>
<form id="form-projeto" novalidate>
<div class="form-row">
  <label for="nome">Nome do projeto</label>
  <input id="nome" type="text" name="nome" value="${data.nome||''}" required aria-required="true" />
  <div class="error-msg" data-for="nome" aria-live="polite"></div>
</div>

<div class="form-row">
  <label for="descricao">Descrição</label>
  <textarea id="descricao" name="descricao" rows="4" required aria-required="true">${data.descricao||''}</textarea>
  <div class="error-msg" data-for="descricao" aria-live="polite"></div>
</div>

<div class="form-row">
  <label for="contato">Contato (email)</label>
  <input id="contato" type="email" name="contato" value="${data.contato||''}" />
  <div class="error-msg" data-for="contato" aria-live="polite"></div>
</div>

<div class="form-row">
<button type="submit">Salvar</button>
</div>
</form>
</section>
`;
}
};