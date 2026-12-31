---
name: css-architecture-organizer
description: Organiza, refatora e estrutura arquivos CSS/SCSS em pastas modulares seguindo o padrão 7-1 adaptado e Cascade Layers (@layer). Use sempre que precisar estruturar estilos de um projeto, quebrar arquivos CSS monolíticos em módulos menores ou configurar uma arquitetura escalável de folhas de estilo.
---

# CSS Architecture Organizer

Esta skill define as instruções e padrões para organizar códigos CSS/SCSS em uma estrutura de pastas modular, previsível e escalável, baseada no **Padrão 7-1** e no uso moderno de **`@layer`** para controle de especificidade.

## Quando Aplicar

- Ao iniciar a estrutura de estilos de um novo projeto web.
- Ao refatorar arquivos CSS grandes/monolíticos (`style.css`, `app.css`, `global.css`).
- Ao criar novos componentes, layouts ou temas e precisar decidir onde salvar os estilos.

---

## Estrutura de Diretórios Padrão

Crie ou reorganize o diretório de estilos (ex: `src/styles/` ou `styles/`) seguindo esta hierarquia:

```text
styles/
├── abstracts/        # Variáveis CSS (--var), tokens de design, mixins e funções (sem output CSS)
│   ├── _variables.css
│   └── _breakpoints.css
├── base/             # Reset, normalize, tipografia base e animações globais
│   ├── _reset.css
│   ├── _typography.css
│   └── _animations.css
├── layout/           # Estrutura macro da aplicação (header, footer, sidebar, grid principal)
│   ├── _header.css
│   ├── _footer.css
│   └── _grid.css
├── components/       # Componentes de UI reutilizáveis e isolados
│   ├── _button.css
│   ├── _card.css
│   └── _modal.css
├── pages/            # Estilos exclusivos de páginas específicas (sobrescritas pontuais)
│   └── _home.css
├── themes/           # Temas visuais (dark mode, high-contrast, white-label)
│   └── _dark.css
├── vendors/          # CSS de bibliotecas de terceiros
└── main.css          # Ponto de entrada único que orquestra as camadas e importações
```

*(Nota: Caso o projeto utilize frameworks baseados em componentes como React, Vue ou Svelte, mantenha `abstracts/`, `base/` e `themes/` na pasta global `styles/`, e coloque os estilos de `components/` e `pages/` co-localizados junto aos respectivos arquivos de componente usando CSS Modules).*

---

## Regras de Execução

Ao organizar ou refatorar o código CSS de um projeto, siga rigorosamente estas etapas:

### 1. Convenção de Nomenclatura
- **Arquivos parciais:** Prefixe todos os arquivos parciais com underscore (`_`), como `_button.css` ou `_variables.css`, para indicar que são módulos importados e não folhas de estilo independentes.
- **Classes:** Utilize **BEM** (`bloco__elemento--modificador`) para evitar colisões globais, exceto quando o projeto já utilizar CSS Modules ou utilitários.

### 2. Separação de Responsabilidades
- **`abstracts/`**: Mova para cá todas as Custom Properties (`:root { --color-primary: ... }`), tokens de espaçamento, fontes e media queries customizadas. Nenhum seletor de elemento ou classe deve existir aqui.
- **`base/`**: Mova seletores de tag HTML pura (`*`, `html`, `body`, `h1`-`h6`, `a`, `img`) e definições `@keyframes`.
- **`layout/`**: Mova containers estruturais (`l-header`, `l-main`, `l-sidebar`, `l-container`).
- **`components/`**: Extraia cada bloco de UI independente para seu próprio arquivo. Um arquivo de componente não deve depender do contexto da página onde está inserido.
- **`pages/`**: Mova regras que se aplicam exclusivamente a uma rota/página específica. Evite criar arquivos aqui se o estilo puder ser abstraído como um componente.

### 3. Orquestração no `main.css` com `@layer`
Configure o arquivo `main.css` definindo explicitamente a ordem de prioridade das camadas para evitar problemas de especificidade:

```css
/* main.css */
@layer reset, base, layout, components, pages, themes;

/* Tokens e variáveis não precisam de layer */
@import url('./abstracts/_variables.css');

/* Camadas ordenadas da menor para a maior especificidade */
@import url('./base/_reset.css') layer(reset);
@import url('./base/_typography.css') layer(base);
@import url('./base/_animations.css') layer(base);

@import url('./layout/_grid.css') layer(layout);
@import url('./layout/_header.css') layer(layout);
@import url('./layout/_footer.css') layer(layout);

@import url('./components/_button.css') layer(components);
@import url('./components/_card.css') layer(components);

@import url('./pages/_home.css') layer(pages);
@import url('./themes/_dark.css') layer(themes);
```

### 4. Checklist de Validação Pós-Refatoração
Antes de concluir a tarefa, verifique:
- [ ] Nenhum arquivo excede ~250 linhas (se exceder, divida em subcomponentes).
- [ ] Não existem valores "mágicos" (cores hexadecimais soltas ou espaçamentos arbitrários) fora de `abstracts/_variables.css`.
- [ ] O uso de `!important` foi eliminado graças à hierarquia de `@layer`.
- [ ] Todos os caminhos de `@import` no `main.css` correspondem exatamente aos arquivos criados.
- [ ] Os links `<link rel="stylesheet">` no HTML apontam apenas para o `main.css` (ou bundle compilado).
