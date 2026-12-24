# S6 · Parte A — Achados no painel de clientes

Avaliador(a): Rafael Soares Felix

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido em |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST" em cor vermelha (cor de ação destrutiva) | 2 (mundo real) / 4 (consistência) | 3 | Conserto 3 |
| 2 | Título e subtítulos | Exibe `SISBANK :: MÓDULO CAD_CLI v0.3` e `Registros (GET /clientes)` com jargão técnico | 2 (mundo real) | 2 | Conserto 1 |
| 3 | Campos do formulário | Sem `<label>`, apenas placeholders técnicos (`nm_cliente`, `nr_doc`, `ds_email`) que somem ao digitar | 2 (mundo real) / 6 (reconhecer) | 3 | Conserto 3 |
| 4 | Ação de salvar / carregar | Ao clicar em `POST`, nada muda na tela por ~1 segundo (nenhum aviso de carregando/salvando e botão não trava) | 1 (visibilidade do status) | 3 | Conserto 3 |
| 5 | Mensagem de erro | Aparece minúscula no canto inferior direito (`Erro 422` / `Erro 409`), some em 2 segundos e não explica o que fazer | 9 (reconhecer e sair do erro) | 4 | Conserto 3 |
| 6 | Campo CPF | Não informa que o CPF deve ter apenas 11 dígitos sem pontos nem traço e não valida antes do envio | 5 (prevenção de erros) / 10 (ajuda) | 3 | Conserto 3 |
| 7 | Modo de edição | Ao clicar em `alt`, o formulário é preenchido mas não há indicação visual de que está editando nem botão para cancelar | 3 (controle e liberdade) / 6 (reconhecer) | 3 | Conserto 3 |
| 8 | Ação de remover (`✕`) | Remove o cliente imediatamente sem pedir confirmação e é um `<span>` verde inacessível pelo teclado | 5 (prevenção de erros) / 4 (consistência) | 4 | Conserto 3 |
| 9 | Barra de depuração e coluna `id` | Mostra `store v0.3 \| req: 1 \| env=dev \| build 2026-11` no topo e coluna `id` na tabela | 8 (design minimalista) | 2 | Conserto 3 |
| 10 | Contraste e foco no CSS | Textos cinza-claro sobre fundo claro (contraste insuficiente em 21 elementos) e `* { outline: none !important; }` apaga o foco do teclado | Acessibilidade (WCAG AA) | 4 | Conserto 2 |
| 11 | Estrutura HTML | Falta `lang="pt-BR"`, `<title>`, `alt` na logo, landmarks (`<header>`, `<main>`), `<thead>`/`<th>` e pula de `<h1>` para `<h4>` | Acessibilidade (HTML semântico) | 3 | Consertos 1 e 3 |
| 12 | Teclado e formulário | Não usa `<form>` (Enter não envia), botão salvar é `<div>` e remover é `<span>` (Tab não alcança), e após remover o foco se perde | 7 (eficiência) / Acessibilidade (SPA) | 4 | Conserto 3 |

## Lighthouse (Acessibilidade, Desktop)
- Antes dos consertos: **47**
- Depois do Passo A6 (Conserto 1 — HTML semântico): **93**
- Depois do Passo A7 (Conserto 2 — Contraste e foco visível): **100**
- Depois do Passo A8 (Conserto 3 — Formulário, rótulos, botões, status e foco): **100**

## Teste do teclado
- Antes: consegui cadastrar um cliente só com o teclado? **Não** (o Tab não alcançava o botão `POST` nem o `✕`, o Enter não enviava o formulário e o contorno de foco estava desativado).
- Depois: **Sim** (foco visível com `:focus-visible`, Tab percorre todos os campos e botões, Enter envia o formulário, validações HTML funcionam, há confirmação na remoção e o foco retorna para um local coerente após salvar, cancelar ou remover).
