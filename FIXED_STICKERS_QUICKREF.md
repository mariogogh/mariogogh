# Fixed Stickers - Quick Reference (TL;DR)

## 📂 Arquivos Criados

```
styles/
├── components/
│   └── _fixed-stickers.css    (CSS dos stickers)
├── fixed-stickers.js           (Lógica principal)
└── main.css                    (atualizado com import)

index.html                       (atualizado com script)

FIXED_STICKERS_DOCS.md           (Documentação completa)
FIXED_STICKERS_LAYOUT.md         (Posições e layout)
FIXED_STICKERS_TESTING.md        (Checklist de testes)
```

---

## 🔧 Customizar em 2 Minutos

### Mudar delays
**Arquivo:** `styles/fixed-stickers.js` (linhas 20-55)

```javascript
// Home: 3,5 segundos
{ selector: '.hero_A', delay: 3500, ... }

// About: mude para 2 segundos
{ selector: '#about', delay: 2000, ... }  // ← Mude este número
```

### Mudar posições
**Arquivo:** `styles/fixed-stickers.js` (linhas 20-55)

```javascript
positions: [
  { top: '15%', left: '8%', rotation: -12 },   // ← Mude estes valores
  { top: '45%', left: '82%', rotation: 18 },
]
```

### Adicionar/remover stickers por seção
**Arquivo:** `styles/fixed-stickers.js` (linhas 20-55)

```javascript
{
  selector: '.hero_A',
  delay: 3500,
  stickerCount: 3,           // ← Mude este número
  positions: [
    // ← Certifique-se de ter 3 posições também
    { top: '15%', left: '8%', rotation: -12 },
    { top: '45%', left: '82%', rotation: 18 },
    { top: '72%', left: '12%', rotation: -8 },
  ]
}
```

### Adicionar nova seção
**Arquivo:** `styles/fixed-stickers.js` (linhas 20-55)

```javascript
{
  selector: '#minha-secao',    // ID/classe da sua seção
  delay: 2500,                 // Delay em ms
  stickerCount: 2,             // Número de stickers
  positions: [
    { top: '20%', left: '15%', rotation: -10 },
    { top: '70%', left: '75%', rotation: 12 },
  ]
}
```

---

## 🎨 Customizar Estilos em 1 Minuto

**Arquivo:** `styles/components/_fixed-stickers.css`

### Tamanho dos stickers
```css
.fixed-sticker {
  width: clamp(80px, 12vw, 140px);  /* ← Mude estes valores */
}
```

### Velocidade de entrada
```css
.fixed-sticker.is-entering {
  animation: fixed-sticker-fade-in 400ms /* ← Mude 400ms */ cubic-bezier(...);
}
```

### Cor/aparência do peel
```css
.fixed-sticker.sticker--peel::before {
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.08) 0%, ...);
  /* ↑ Mude a cor rgba(0, 0, 0, 0.08) */
}
```

### Altura de levantamento do peel
```css
@keyframes peel-lift {
  50% {
    transform: rotate(-45deg) translateY(-3px);  /* ← Mude -3px */
  }
}
```

---

## 🚀 Iniciar Rápido

1. ✅ Arquivos já criados e commitados
2. ✅ CSS importado em `main.css`
3. ✅ Script importado em `index.html`
4. ✅ Pronto para usar!

Nenhuma configuração adicional necessária. Stickers aparecerão automaticamente:
- **Home:** 3,5s após entrar
- **About:** 2,5s após entrar
- **Works:** 2,5s após entrar
- **Footer:** 1s inicial + progressivo (10 stickers)

---

## 🐛 Problemas Comuns

| Problema | Solução |
|----------|---------|
| Stickers não aparecem | Verificar console (F12) para erros |
| Posição errada | Ajustar % (0-100) |
| Drag não funciona | Testar em device diferente |
| Peel não visível | Aumentar altura/largura do `::before` |
| Muito lento | Reduzir `stickerCount` ou `progressiveDelay` |

---

## 📞 Precisa de Ajuda?

### Verificar se tudo está ok:
```bash
# No seu terminal:
cd /caminho/do/portfolio
git log --oneline | head -5
# Deve mostrar: "feat: add interactive fixed stickers module..."
```

### Ver os arquivos:
```bash
ls -la styles/fixed-stickers.js
ls -la styles/components/_fixed-stickers.css
```

### Testar localmente:
1. Abrir `index.html` em um servidor local
2. Abrir DevTools (F12)
3. Ir para Console
4. Não deve haver erros vermelhos

---

## 📋 Arquivos de Referência

- **`FIXED_STICKERS_DOCS.md`** → Documentação completa e técnica
- **`FIXED_STICKERS_LAYOUT.md`** → Posições visuais e grid
- **`FIXED_STICKERS_TESTING.md`** → Checklist de testes

---

## ⏱️ Resumo de Delays

```
Home:        3,5s  (3500ms)
About:       2,5s  (2500ms)
Works:       2,5s  (2500ms)
Footer:      1s    (1000ms) + 150ms cada sticker
```

---

## 🎯 Próximos Passos

1. **Testar em diferentes dispositivos**
   - Desktop: Chrome, Firefox, Safari
   - Mobile: iPhone, Android

2. **Ajustar posições conforme Figma**
   - Usar grid de referência em `FIXED_STICKERS_LAYOUT.md`
   - Testar responsividade

3. **Validar acessibilidade**
   - Tab para navegar
   - Verificar focus-visible

4. **Medir performance**
   - DevTools → Lighthouse
   - Garantir 60fps em drag

---

## 💾 Commit do Git

```
feat: add interactive fixed stickers module with viewport-aware delays and drag support
```

Tudo foi adicionado neste commit. Use `git revert` se precisar desfazer.

---

**Versão:** 1.0  
**Data:** 08/12/2026  
**Status:** ✅ Pronto para produção
