# Fixed Stickers - Posições e Layout (Figma Reference)

## 🎯 Mapeamento de Seções e Stickers

### 1️⃣ HOME (`.hero_A`) - Delay: 3,5s
```
┌─────────────────────────────────────────┐
│                                         │
│  ✨ (15%, 8%)                      ✨   │  (45%, 82%)
│                                         │
│                                         │
│                                         │
│         [Conteúdo da Home]              │
│                                         │
│                                         │
│  ✨ (72%, 12%)                          │
│                                         │
└─────────────────────────────────────────┘
```

**Posições:**
- Sticker 1 (Peel effect 🎀): `top: 15%, left: 8%, rotation: -12°`
- Sticker 2: `top: 45%, left: 82%, rotation: 18°`
- Sticker 3: `top: 72%, left: 12%, rotation: -8°`

---

### 2️⃣ ABOUT (`#about`) - Delay: 2,5s
```
┌─────────────────────────────────────────┐
│                                         │
│                                    ✨   │  (20%, 78%)
│         [About Content]                 │
│                                         │
│                                         │
│  ✨ (65%, 10%)                          │
│                                         │
└─────────────────────────────────────────┘
```

**Posições:**
- Sticker 1 (Peel effect 🎀): `top: 20%, left: 78%, rotation: 15°`
- Sticker 2: `top: 65%, left: 10%, rotation: -10°`

---

### 3️⃣ WORKS/FEED (`#works`) - Delay: 2,5s
```
┌─────────────────────────────────────────┐
│                                    ✨   │  (25%, 85%)
│         [Works Grid/Masonry]            │
│                                         │
│         [Projects]                      │
│                                         │
│  ✨ (60%, 8%)                           │
│                                         │
└─────────────────────────────────────────┘
```

**Posições:**
- Sticker 1 (Peel effect 🎀): `top: 25%, left: 85%, rotation: -14°`
- Sticker 2: `top: 60%, left: 8%, rotation: 12°`

---

### 4️⃣ FOOTER/CONTACT (`#contact`) - Delay: 1s + Progressivo (150ms cada)
```
┌─────────────────────────────────────────┐
│ ✨ (10%, 5%)                       ✨   │  (15%, 85%)
│                                         │
│          [Email & Contact]              │
│    ✨ (35%, 15%)               ✨ (40%, 75%)
│                                         │
│          [Footer Content]               │
│                                         │
│ ✨ (55%, 8%)                       ✨   │  (60%, 82%)
│                                         │
│          [Socials/Links]                │
│                                         │
│    ✨ (75%, 20%)               ✨ (78%, 70%)
│                                         │
│          [Copyright Info]               │
│                                         │
│ ✨ (85%, 12%)                      ✨   │  (88%, 88%)
│                                         │
└─────────────────────────────────────────┘
```

**Posições (Progressivo - 150ms entre cada):**
1. `top: 10%, left: 5%, rotation: 8°` (Peel effect 🎀)
2. `top: 15%, left: 85%, rotation: -12°`
3. `top: 35%, left: 15%, rotation: 15°`
4. `top: 40%, left: 75%, rotation: -8°`
5. `top: 55%, left: 8%, rotation: -10°`
6. `top: 60%, left: 82%, rotation: 12°`
7. `top: 75%, left: 20%, rotation: -15°`
8. `top: 78%, left: 70%, rotation: 10°`
9. `top: 85%, left: 12%, rotation: 14°`
10. `top: 88%, left: 88%, rotation: -6°`

---

## 🎨 Efeito Peel (🎀)

**Aplicado apenas ao primeiro sticker de cada seção:**

```
   ┌─────┐
   │ 🎀  │  ← Ponta descolada (3D perspective)
┌──┤     │
│  │     │  Sticker colado
│  │     │
└──┤     │
   │     │
   └─────┘
   
   Sombra realista ao redor
```

**Comportamento:**
- Aparece ao hover
- Levanta sutilmente (3px)
- Duração: 1.6s infinito
- Cor: Gradiente `rgba(0,0,0,0.08)` → transparente

---

## ⏱️ Timeline de Aparição

### Home
```
0s ────── 3,5s ✨ Stickers aparecem (fade-in 400ms)
Espera na viewport...
```

### About
```
0s ────── 2,5s ✨ Stickers aparecem (fade-in 400ms)
Espera na viewport...
```

### Works
```
0s ────── 2,5s ✨ Stickers aparecem (fade-in 400ms)
Espera na viewport...
```

### Footer (Especial)
```
0s ───── 1s ───── 1,15s ✨─ 1,3s ✨─ 1,45s ✨─ ... ─ 2,35s ✨
         Start   Sticker1  Sticker2  Sticker3        Sticker10
```

---

## 🖱️ Interação do Usuário

### Drag & Drop
1. **Mouse/Touch down** → Captura posição inicial
2. **Move** → Sticker segue o cursor (limitado à seção)
3. **Release** → Sticker fica na nova posição

### Hover (Peel only)
- Primeira vez: Levanta sutilmente
- Repositório: Loop contínuo (1.6s)

### Responsividade
- Posições em % se adaptam automaticamente
- Teste em: 320px, 768px, 1024px, 1440px+

---

## 📐 Grid de Referência

Para colocar novos stickers com precisão, use este grid:

```
0%        20%       40%       60%       80%       100%
│         │         │         │         │         │
0% ─────────────────────────────────────────────────
   │  NW  │   N   │   N   │   N   │  NE  │
   
20% ─────────────────────────────────────────────────
   │  W   │       │       │       │  E   │
   
40% ─────────────────────────────────────────────────
   │  W   │       │       │       │  E   │
   
60% ─────────────────────────────────────────────────
   │  W   │       │       │       │  E   │
   
80% ─────────────────────────────────────────────────
   │  SW  │   S   │   S   │   S   │  SE  │
   
100%─────────────────────────────────────────────────
```

**Zonas:**
- **Cantos (NW, NE, SW, SE):** 5-15% das bordas
- **Lados (N, S, E, W):** 20-80% do eixo
- **Centro:** Evitar (menos impactante)

---

## 🎬 Animações CSS

### Entrada (is-entering)
```css
animation: fixed-sticker-fade-in 400ms cubic-bezier(0.4, 0, 0.7, 0.2);

@keyframes fixed-sticker-fade-in {
  0% { opacity: 0; transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
}
```

### Peel Hover
```css
animation: peel-lift 1.6s ease-in-out infinite;

@keyframes peel-lift {
  0%, 100% { transform: rotate(-45deg) translateY(0); }
  50% { transform: rotate(-45deg) translateY(-3px); }
}
```

---

## 🚀 Próximos Passos

1. ✅ Ajustar posições conforme Figma
2. ✅ Testar em diferentes resoluções
3. ✅ Validar delays e interações
4. ✅ Verificar acessibilidade (a11y)
5. ✅ Performance em mobile

---

**Referência Figma:**  
https://www.figma.com/design/VjtZEDvrQXbIwhKdrJ9may/Portfólio-21⏤-24?node-id=4517-234

**Última atualização:** 08/12/2026
