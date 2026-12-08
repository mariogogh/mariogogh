# Fixed Stickers - Documentação Técnica

## 📋 Visão Geral

Sistema modular de stickers interativos fixos em seções específicas do portfolio com:
- ✅ Delay baseado em permanência na viewport
- ✅ Drag & drop com posicionamento percentual
- ✅ Efeito "peel" sutil em 1 sticker por seção
- ✅ Preenchimento progressivo no footer
- ✅ Zero animações contínuas

## 📁 Arquivos

### 1. `styles/components/_fixed-stickers.css`
CSS dos stickers fixos com:
- `.fixed-sticker` - Classes base
- `.is-entering` - Animação de entrada (fade-in)
- `.is-dragging` - Estado durante drag
- `.sticker--peel` - Efeito de ponta descolando (hover)

**Notas de estilo:**
- Largura: `clamp(80px, 12vw, 140px)` - responsivo
- Z-index: 100 (evita conflitos)
- Transform: `rotate()` com CSS variables
- Peel: Usa `::before` (ponta) e `::after` (sombra)

### 2. `styles/fixed-stickers.js`
Lógica principal com classe `FixedStickersManager`:

#### Configuração de Seções
```javascript
{
  selector: '.hero_A',        // Seletor CSS da seção
  delay: 3500,                // Delay em ms (3.5s = Home)
  stickerCount: 3,            // Número de stickers
  positions: [                // Posições em %
    { top: '15%', left: '8%', rotation: -12 },
    // ...
  ],
  isFooter: false,            // Flag para footer
  isProgressive: false,       // Preenchimento gradual
  progressiveDelay: 150       // Delay entre cada sticker no footer
}
```

#### Seções Configuradas
1. **Home (`.hero_A`)**
   - Delay: 3,5 segundos
   - Stickers: 3
   - Posições: Distribuídas na tela

2. **About (`#about`)**
   - Delay: 2,5 segundos
   - Stickers: 2

3. **Works (`#works`)**
   - Delay: 2,5 segundos
   - Stickers: 2

4. **Footer/Contact (`#contact`)**
   - Delay: 1 segundo (inicial)
   - Stickers: 10 (preenchimento progressivo)
   - Progressivo: Cada 150ms aparece 1 sticker
   - Comportamento especial: Interrompe ao sair

## 🎮 Comportamento

### Entrada em Viewport
1. `IntersectionObserver` monitora cada seção
2. Ao entrar (threshold: 10%), timer inicia
3. Contador pausa se sair da viewport
4. Stickers aparecem após delay cumprido

### Drag & Drop
1. Click/touch em qualquer sticker = drag ativado
2. Movimento relativo à seção (posições em %)
3. Ao soltar: posição fica fixa (sem retorno)
4. Clamp automático dentro da seção

### Efeito Peel
- Aplicado apenas ao 1º sticker de cada seção (`index === 0`)
- `::before` cria ponta descolada (20% × 25%)
- `::after` adiciona sombra realista
- Hover: Levanta sutilmente (`animation: peel-lift`)
- Duração: 1.6s infinito (apenas no hover)

### Footer Progressivo
1. 1º timer (1s): Aguarda
2. Cada sticker: Delay progressivo (150ms entre eles)
3. Ao sair da viewport: Cancela todos os timers
4. Stickers já visíveis: Permanecem

## 🛠️ Customização

### Modificar Delays
```javascript
{
  selector: '.hero_A',
  delay: 2000,  // Mude para 2 segundos
  // ...
}
```

### Modificar Posições
```javascript
positions: [
  { top: '20%', left: '10%', rotation: 0 },   // Adicione mais
  { top: '50%', left: '80%', rotation: 15 },
]
```

### Modificar Conta de Stickers
```javascript
stickerCount: 5,  // Aumente
positions: [      // Certifique-se de ter 5 posições também
  // ...
]
```

### Adicionar Nova Seção
```javascript
{
  selector: '#minha-secao',
  delay: 2500,
  stickerCount: 2,
  positions: [
    { top: '30%', left: '15%', rotation: -10 },
    { top: '70%', left: '75%', rotation: 12 },
  ],
}
```

## 🎨 Customizar Estilos

### Tamanho dos Stickers
```css
.fixed-sticker {
  width: clamp(80px, 12vw, 140px);  /* Mude os valores */
}
```

### Velocidade de Entrada
```css
.fixed-sticker.is-entering {
  animation: fixed-sticker-fade-in 400ms /* Mude 400ms */ cubic-bezier(...);
}
```

### Peel Effect
```css
.fixed-sticker.sticker--peel::before {
  width: 20%;     /* Tamanho da ponta */
  height: 25%;    /* Altura da ponta */
  background: linear-gradient(...); /* Cor/gradiente */
}
```

## 🔍 Troubleshooting

### Stickers não aparecem
- Verifique se a seção tem `position: relative`
- Confirme que o seletor CSS está correto
- Abra DevTools → Console para erros

### Stickers em posição errada
- Certifique-se de que % está entre 0-100
- Ajuste os % conforme o layout
- Teste em diferentes resoluções

### Drag não funciona
- Verifique `touch-action: none` no CSS
- Confirme que `pointer-capture` está ativo
- Teste em diferentes dispositivos

### Peel effect não aparece
- Apenas 1º sticker por seção tem efeito
- Verifique hover com DevTools
- Confirme `perspective: 1200px` no `.sticker--peel`

## 📱 Responsividade

- Stickers usam `clamp()` para escala automática
- Posições em % se adaptam a qualquer tela
- Drag funciona em mobile e desktop
- Teste com `Toggle Device Toolbar` no DevTools

## ♿ Acessibilidade

- Todos os stickers têm `aria-label`
- Suportam navegação por teclado (`:focus-visible`)
- `user-select: none` evita seleção acidental
- Redução de movimento: `prefers-reduced-motion`

## 🚀 Performance

- **IntersectionObserver**: Evita verificações constantes
- **Timers limpios**: Cancelados ao sair da viewport
- **Drag otimizado**: Transform ao invés de reflow
- **Z-index baixo**: Não interfere com outros elementos

## 📝 Notas

- Stickers aleatórios da lista de 30 disponíveis
- Posições **absolutas dentro da seção** (não `fixed`)
- Sem animação contínua (apenas entrada)
- Compatível com `prefers-reduced-motion`

---

**Criado em:** 08/12/2026  
**Versão:** 1.0  
**Compatibilidade:** Todos os browsers modernos (Chrome, Firefox, Safari, Edge)
