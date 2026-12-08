# Checklist de Testes - Fixed Stickers

## ✅ Testes de Visualização

### Home (`.hero_A`)
- [ ] Aguarde 3,5 segundos na home
- [ ] 3 stickers devem aparecer com fade-in
- [ ] Um deles (superior esquerdo) tem efeito peel
- [ ] Peel levanta sutilmente ao passar mouse
- [ ] Clique + arraste qualquer sticker para mover
- [ ] Ao soltar, sticker fica fixo na nova posição
- [ ] Ao sair da home, continuam visíveis

### About (`#about`)
- [ ] Scroll até seção About
- [ ] Aguarde 2,5 segundos
- [ ] 2 stickers aparecem com fade-in
- [ ] Um deles (superior direito) tem efeito peel
- [ ] Mesmo comportamento de drag & drop
- [ ] Posições exatas conforme especificado

### Works/Feed (`#works`)
- [ ] Scroll até seção Works
- [ ] Aguarde 2,5 segundos
- [ ] 2 stickers aparecem com fade-in
- [ ] Um deles (superior direito) tem efeito peel
- [ ] Drag & drop funcional
- [ ] Interações responsivas

### Footer (`#contact`)
- [ ] Scroll até footer
- [ ] Aguarde 1 segundo inicial
- [ ] Stickers aparecem um por um (progressivo)
- [ ] Total de 10 stickers preenchendo a tela
- [ ] Intervalo de ~150ms entre cada um
- [ ] Ao sair do footer, não aparecem mais

---

## 🖱️ Testes de Interação

### Drag & Drop
- [ ] Funciona com mouse
- [ ] Funciona com touch (mobile)
- [ ] Cursor muda para "grab" (hover)
- [ ] Cursor muda para "grabbing" (durante arraste)
- [ ] Sticker segue o cursor
- [ ] Permanece dentro da seção
- [ ] Nova posição é preservada após soltar

### Peel Effect
- [ ] Apenas 1º sticker por seção tem efeito
- [ ] Aparece sutilmente (ponta descolada)
- [ ] Levanta 3px ao hover
- [ ] Volta à posição original sem hover
- [ ] Animação suave (1.6s infinito)

---

## 📱 Testes Responsivos

- [ ] 320px (mobile pequeno)
  - Stickers dimensionam corretamente
  - Drag funciona
  - Peel visível

- [ ] 768px (tablet)
  - Layout mantém proporções
  - Posições estão corretas
  - Interações funcionam

- [ ] 1024px (desktop menor)
  - Sem sobreposições
  - Texto legível
  - Performance boa

- [ ] 1440px+ (desktop grande)
  - Distribuição equilibrada
  - Sem espaçamento excessivo

---

## ⌨️ Testes de Acessibilidade

- [ ] Stickers têm `aria-label`
- [ ] Podem ser focados com TAB
- [ ] Outline visível em `:focus-visible`
- [ ] Keyboard navigation funciona
- [ ] Redução de movimento respeita `prefers-reduced-motion`

---

## 🎬 Testes de Animação

- [ ] Entrada (fade-in): Suave, sem saltos
- [ ] Duração: ~400ms
- [ ] Easing: Cubic-bezier correto
- [ ] Sem animação contínua (vaga/flutuação)
- [ ] Peel hover: Apenas ao hover

---

## 🐛 Testes de Debug

### Console
- [ ] Sem erros JavaScript
- [ ] Sem warnings de CSS
- [ ] IntersectionObserver funcionando
- [ ] Timers iniciados/cancelados corretamente

### DevTools
- [ ] Inspect sticker → Verificar classes
- [ ] Verificar `position: absolute`
- [ ] Verificar `z-index: 100`
- [ ] Verificar transforms

### Performance
- [ ] Nenhum janelamento durante drag
- [ ] FPS estável em 60fps
- [ ] Sem memory leak ao mover stickers
- [ ] Sem re-renders desnecessários

---

## 🌐 Testes de Navegação

- [ ] Voltar para home → Stickers permanecem
- [ ] Scroll rápido → Sem quebras
- [ ] Reload página → Stickers resetam
- [ ] Link externo → Não abre em nova aba (button, não link)

---

## 📸 Testes Visuais

### Alinhamento
- [ ] Stickers no lugar certo
- [ ] Rotações conforme especificado
- [ ] Sem sobreposição com conteúdo

### Qualidade
- [ ] Imagens crisp (sem blur)
- [ ] Cores vibrantes
- [ ] Sem artefatos

### Compatibilidade
- [ ] Chrome/Chromium ✅
- [ ] Firefox ✅
- [ ] Safari ✅
- [ ] Edge ✅

---

## 📝 Notas para Ajustes

Se algo não funcionar:

1. **Stickers não aparecem:**
   - Verificar DevTools → Console
   - Confirmar seletores CSS
   - Garantir `position: relative` na seção

2. **Posição errada:**
   - Ajustar % nas posições
   - Testar responsividade
   - Verificar container dimensions

3. **Drag não funciona:**
   - Verificar `touch-action: none`
   - Testar em devices diferentes
   - Confirmar pointer events

4. **Peel não visível:**
   - Verificar hover em DevTools
   - Aumentar tamanho do `::before`
   - Ajustar cor/gradiente

---

## ✨ Resultado Esperado

✅ Stickers aparecem automaticamente em cada seção  
✅ Tempo de espera baseado em permanência  
✅ Peel effect sutil e elegante  
✅ Drag & drop suave e responsivo  
✅ Nenhuma animação contínua  
✅ Totalmente acessível  
✅ Performance otimizada  

---

**Data:** 08/12/2026  
**Versão:** 1.0
