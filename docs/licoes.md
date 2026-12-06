# Lições aprendidas

- 2026-11-20 · O formulário da versão no GitHub Pages só mostrava um resumo na tela e não enviava nada: nenhum contato chegava. Regra: todo formulário público tem destino real (banco + aviso) e teste que confirma que o contato foi gravado.
- 2026-12-06 · Auditoria: a versão antiga do site (index.html e CNAME na raiz) ainda era publicada pelo GitHub Pages. Regra: ao migrar de hospedagem, apagar os arquivos da hospedagem antiga e desligar o serviço antigo no mesmo dia.
- 2026-12-06 · Auditoria: o "sal" do resumo de IP tinha um valor fixo no código público. Regra: nenhum sal ou segredo com valor padrão fixo; sem variável, sortear na subida.
