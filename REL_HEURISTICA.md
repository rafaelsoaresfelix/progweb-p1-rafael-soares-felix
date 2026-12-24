# Relatório de Avaliação Heurística e Acessibilidade — Projeto 1

- **Sistema avaliado:** Clínica Ágil — Painel de Agendamentos (`frontend/`)
- **URL publicada:** https://progweb-p1-rafael-soares-felix-fron.vercel.app
- **Avaliador:** Rafael Soares Felix
- **Escala de gravidade (Nielsen):** 0 (não é problema) · 1 (cosmético) · 2 (menor) · 3 (grave) · 4 (catastrófico)

---

## Verificações de acessibilidade (estado inicial)

- **Lighthouse (Acessibilidade, Desktop):** avaliado em janela anônima (`docs/s6/lighthouse-antes.png`).
- **Teclado (Tab / Shift+Tab / Enter):** todos os campos e botões são alcançáveis via teclado e o `Enter` envia os formulários, porém o foco se perde após a remoção de um registro da tabela e o contorno padrão do Bootstrap tem destaque discreto.
- **Itens de SPA:**
  - Região viva (`role="status" aria-live="polite"`): presente em `#aviso`, mas diferencia sucesso e erro apenas pela cor.
  - Estado de carregamento: presente nas listas e no botão de salvar (`Salvando…`).
  - Gestão de foco após ações: ausente ao remover itens ou cancelar/concluir edição.

---

## Problemas encontrados

### Problema 1
- **Onde:** Formulário e tabela de Consultas (`frontend/index.html` e `frontend/js/ui/consultaView.js`)
- **O que observei:** O campo "Data e Hora" é um input de texto livre com placeholder técnico (`AAAA-MM-DDTHH:MM:SSZ`), sem seletor de data/hora e sem dica de preenchimento ao lado. Na tabela, a data também aparece no formato ISO bruto (`2026-12-01T14:00:00Z`) em vez de formato brasileiro (`dd/mm/aaaa hh:mm`).
- **Heurística violada:** 2 (Correspondência com o mundo real) e 10 (Ajuda e documentação)
- **Gravidade:** 3
- **Correção proposta:** Substituir o campo por `<input type="datetime-local">`, adicionar dica de apoio (`form-text`) e formatar a exibição na tabela com `toLocaleString('pt-BR')`.
- **Evidência:** `docs/s6/p1.png`

### Problema 2 *(corrigido nesta S6)*
- **Onde:** Coluna "Ações" das tabelas de Pacientes e Consultas (`frontend/js/ui/pacienteView.js` e `frontend/js/ui/consultaView.js`)
- **O que observei:** Todos os botões de ação nas linhas têm apenas o texto genérico `"Editar"` e `"Remover"`, sem `aria-label` contextual. Em leitores de tela, a navegação pelos botões anuncia repetidamente `"Editar, Remover, Editar, Remover"` sem indicar a qual paciente ou consulta a ação pertence.
- **Heurística violada:** Acessibilidade (rótulos contextuais / WCAG 2.4.4) e 6 (Reconhecer em vez de lembrar)
- **Gravidade:** 3
- **Correção proposta:** Adicionar `aria-label` descritivo em cada botão (ex.: `aria-label="Editar Ana Silva"` e `aria-label="Remover consulta de Ana Silva — Cardiologia"`).
- **Evidência:** `docs/s6/p2.png`

### Problema 3 *(corrigido nesta S6)*
- **Onde:** Ações de remoção, salvamento e cancelamento nas duas entidades (`frontend/js/main.js`, `frontend/index.html`, `frontend/css/style.css`)
- **O que observei:** Ao remover um paciente ou consulta, a linha que detinha o foco desaparece do DOM e o foco do teclado se perde (voltando ao topo da página). Ao salvar ou cancelar edição, o foco também não retorna para o campo inicial. Além disso, o CSS não define `:focus-visible` de alto contraste.
- **Heurística violada:** Acessibilidade específica de SPA (gestão de foco após remoção/ação) e 7 (Flexibilidade e eficiência de uso)
- **Gravidade:** 3
- **Correção proposta:** Adicionar `tabindex="-1"` aos títulos `#titulo-pacientes` e `#titulo-consultas` para receber foco após remoções, devolver o foco ao primeiro campo do formulário ao salvar ou cancelar, e adicionar regra `:focus-visible` com alto contraste em `frontend/css/style.css`.
- **Evidência:** `docs/s6/p3.png`

### Problema 4
- **Onde:** Cabeçalho, rodapé, tabelas (coluna `#`) e diálogo de confirmação (`frontend/index.html` e `frontend/js/main.js`)
- **O que observei:** O cabeçalho exibe *"SPA em Vanilla JS consumindo a API em camadas da Semana 3"* e o rodapé mostra *"Semana 4"*, jargões voltados ao desenvolvedor. As tabelas exibem a coluna `#` (ID interno do banco) e o diálogo de remoção pergunta `"Remover o paciente #1?"` em vez de exibir o nome do paciente.
- **Heurística violada:** 8 (Design estético e minimalista) e 2 (Correspondência com o mundo real)
- **Gravidade:** 2
- **Correção proposta:** Trocar o subtítulo por uma descrição voltada ao usuário final (*"Gestão de pacientes e agendamento de consultas"*), ocultar o ID interno nas tabelas e exibir o nome do registro na confirmação de exclusão.
- **Evidência:** `docs/s6/p4.png`

### Problema 5
- **Onde:** Faixa de avisos (`frontend/js/ui/aviso.js`) e formulários com `novalidate` (`frontend/index.html`)
- **O que observei:** A faixa de aviso (`#aviso`) diferencia mensagens de sucesso e erro apenas pela cor (verde/vermelho), sem prefixo textual (`"Pronto: "` / `"Erro: "`), dificultando a leitura para usuários com daltonismo. Além disso, os formulários têm `novalidate`, impedindo a validação nativa antes da chamada à API.
- **Heurística violada:** Acessibilidade (WCAG 1.4.1 — não depender apenas da cor) e 5 (Prevenção de erros)
- **Gravidade:** 2
- **Correção proposta:** Incluir prefixos textuais `"Pronto: "` e `"Erro: "` em `aviso.js` e habilitar validação client-side com feedback visual nos campos inválidos.
- **Evidência:** `docs/s6/p5.png`

### Problema 6
- **Onde:** Listas de Pacientes e Consultas (`frontend/index.html`)
- **O que observei:** Não há campo de busca por nome de paciente nem filtro de consultas por paciente ou status (embora a API já ofereça `GET /consultas?pacienteId=`). Com muitos registros, localizar um item exige rolagem manual.
- **Heurística violada:** 7 (Flexibilidade e eficiência de uso)
- **Gravidade:** 2
- **Correção proposta:** Adicionar barra de busca por nome na seção de pacientes e filtros por paciente e status na seção de consultas.
- **Evidência:** `docs/s6/p6.png`

---

## Resumo e plano para o Projeto 2

Foram identificados **6 problemas** (3 de acessibilidade/SPA e 3 de usabilidade/heurísticas de Nielsen).

- **Corrigidos nesta Semana 6 (Passo B5):**
  - **Problema 2:** adição de `aria-label` descritivo em todos os botões de ação das tabelas.
  - **Problema 3:** gestão de foco na SPA após remover, salvar e cancelar + `:focus-visible` de alto contraste.

- **3 problemas priorizados para resolver no Projeto 2:**
  1. **Problema 1 (gravidade 3):** substituir o campo de data/hora ISO por seletor nativo (`datetime-local`) e formatar datas no padrão brasileiro (`dd/mm/aaaa hh:mm`).
  2. **Problema 4 (gravidade 2):** remover jargões técnicos da interface (cabeçalho/rodapé/IDs) e exibir nomes humanos nas confirmações.
  3. **Problema 6 (gravidade 2):** adicionar busca de pacientes e filtro de consultas por paciente e status.
