---
name: "native-layout-skill"
version: "2.0.0"
description: "Conjunto de ferramentas e componentes para transformar aplicações React em experiências com aparência de App Nativo (WebView/PWA Standalone) e tema premium FerTaise."
---

# Native Layout Skill 📱

## Changelog
| Versão | Data       | Descrição                                          |
|--------|------------|----------------------------------------------------|
| 2.0.0  | 2026-03-10 | Tokens CSS documentados, exemplos de componentes, PWA standalone, reorganização UX Mobile |
| 1.0.0  | 2026-03-01 | Versão inicial com paleta FerTaise e componentes base |

---

## Regras de Acionamento (Triggers)

**Palavras-chave que ativam esta skill:**
- `FerTaise`
- `layout nativo`
- `app nativo`
- `PWA standalone`
- `visual premium Forja`

**Regra:** Sempre que o usuário mencionar qualquer uma das palavras acima, aplique todas as regras de design descritas aqui antes de criar ou editar qualquer componente.

---

## Identidade Visual FerTaise

Baseada no chocolate **Ferrero Rocher**:

| Token CSS              | Valor HEX | Descrição               |
|------------------------|-----------|-------------------------|
| `--ft-gold`            | `#d4af37` | Ouro (Foil)             |
| `--ft-dark-choco`      | `#3c2a21` | Marrom Escuro (Cacau)   |
| `--ft-cream`           | `#f3e7d0` | Creme (Avelã)           |
| `--ft-hazelnut`        | `#8c6239` | Avelã                   |

**Tema Claro (`:root`):**

```css
--ft-bg: var(--ft-cream);
--ft-surface: #ffffff;
--ft-card: #f9f5f0;
--ft-text: var(--ft-dark-choco);
--ft-text-muted: #6b5a50;
--ft-border: #e2d1c3;
```

**Tema Escuro (`[data-theme='dark']`):**

```css
--ft-bg: #1a1512;
--ft-surface: #2a211c;
--ft-card: #3c2a21;
--ft-text: var(--ft-cream);
--ft-text-muted: #cdbfa8;
--ft-border: #4c3a2b;
```

> [!NOTE]
> Todos os tokens são definidos em `resources/styles/native.css` e são importados automaticamente no `App.tsx` via `import '../.agent/.skill/layout-skill/resources/styles/native.css'`.

---

## Regras de Design FerTaise

1. **Nativo Autêntico**: O app deve parecer uma WebView nativa (PWA full screen).
   - Remova qualquer link ou barra que denuncie o ambiente web.
   - Use `viewport-fit=cover` no `index.html`.
2. **Temas**: Suporte obrigatório para modos **Claro** e **Escuro**, alternáveis em Perfil/Configurações. Estado salvo no `App.tsx` via `useState`.
3. **Instalação PWA**: Deve haver um botão de "Instalar Aplicativo" em **Perfil → Plataforma**, usando o componente `<InstallApp />`.

---

## Regras Globais

1. **Consistência de Tema**: Respeite `data-theme` no `documentElement`.
2. **Performance Mobile**: Evite animações com `will-change` excessivo ou CSS pesado.
3. **Obrigatórios**: `SafeContainer` e `NativeHeader` em todas as telas de nível superior.
4. **Documentação**: Sempre documente novos componentes na seção **Componentes Disponíveis** deste arquivo.

---

## UX Mobile – Diretrizes

1. **Scroll**: Use `-webkit-overflow-scrolling: touch` e `overscroll-behavior: none` no body.
2. **Interação**: Prefira eventos `onTouchStart` para feedback imediato. Use a classe `native-active` para feedback visual (scale + opacity).
3. **Tipografia**: Priorize fontes de sistema nativas ou `system-ui`. Para destaque, use `font-black tracking-tight`.
4. **Safe Areas**: Use as classes utilitárias `.pt-safe`, `.pb-safe`, `.px-safe` para respeitar notch e home indicator.
5. **Bottom Navigation**: Sempre `position: fixed; bottom: 0; z-index: 1000;`. O conteúdo principal deve ter `padding-bottom` suficiente para não ser coberto pela barra.

---

## Padrões Visuais Modernos

1. **Space & Rhythm**: Escala de 4px (múltiplos de 4). Card radius padrão: `rounded-[24px]` ou `rounded-[32px]`.
2. **Sombras**: Use `shadow-xl` com cores customizadas: `shadow-[var(--ft-gold)]/10`.
3. **Glassmorfismo**: Use `.glass` ou `bg-surface/60 backdrop-blur-md`. Sempre com `border border-white/10`.
4. **Tailwind First**: Use classes Tailwind para 90% do layout. Reserve `@apply` para patterns repetitivos (ex: `native-button`, `native-card`).

---

## Utilitários CSS Disponíveis

| Classe          | Descrição                                           |
|-----------------|-----------------------------------------------------|
| `.glass`        | Glassmorfismo com backdrop-blur e borda sutil       |
| `.no-scrollbar` | Esconde barra de scroll mantendo funcionalidade     |
| `.native-active`| Feedback visual ao toque (scale 0.98 + opacity 0.6)|
| `.pt-safe`      | `padding-top: env(safe-area-inset-top)`             |
| `.pb-safe`      | `padding-bottom: env(safe-area-inset-bottom)`       |
| `.px-safe`      | `padding-left/right: env(safe-area-inset-*)`        |

---

## Componentes Disponíveis

### `SafeContainer`

Container raiz que respeita Safe Areas (notch, home indicator). Deve envolver todas as páginas.

**Props:**
| Prop            | Tipo      | Padrão   | Descrição                             |
|-----------------|-----------|----------|---------------------------------------|
| `children`      | ReactNode | —        | Conteúdo da tela                      |
| `className`     | string    | `''`     | Classes extras                        |
| `disableTop`    | boolean   | `false`  | Desativa safe area superior           |
| `disableBottom` | boolean   | `false`  | Desativa safe area inferior           |

```tsx
import { SafeContainer } from '../.agent/.skill/layout-skill/resources/components/SafeContainer';

<SafeContainer className="max-w-md mx-auto">
  {/* conteúdo */}
</SafeContainer>
```

---

### `NativeHeader`

Cabeçalho fixo com título centralizado e slots para ações laterais.

**Props:**
| Prop          | Tipo      | Padrão | Descrição                  |
|---------------|-----------|--------|----------------------------|
| `title`       | string    | —      | Título da tela             |
| `leftAction`  | ReactNode | —      | Botão/ícone à esquerda     |
| `rightAction` | ReactNode | —      | Botão/ícone à direita      |
| `className`   | string    | `''`   | Classes extras             |

```tsx
import { NativeHeader } from '../.agent/.skill/layout-skill/resources/components/NativeHeader';

<NativeHeader
  title="Painel"
  leftAction={<button onClick={openMenu}><Menu /></button>}
  rightAction={<button onClick={goToProfile}><User /></button>}
/>
```

---

### `BottomSheet`

Painel deslizante inferior para ações secundárias ou formulários.

**Props:**
| Prop         | Tipo       | Padrão  | Descrição                    |
|--------------|------------|---------|------------------------------|
| `isOpen`     | boolean    | —       | Controla visibilidade        |
| `onClose`    | () => void | —       | Callback ao fechar           |
| `title`      | string     | —       | Título do sheet (opcional)   |
| `children`   | ReactNode  | —       | Conteúdo interno             |

```tsx
import { BottomSheet } from '../.agent/.skill/layout-skill/resources/components/BottomSheet';

<BottomSheet isOpen={isOpen} onClose={() => setIsOpen(false)} title="Confirmar Ação">
  <p>Conteúdo aqui</p>
</BottomSheet>
```

---

### `InstallApp`

Botão inteligente de instalação PWA. Detecta automaticamente se o app já está instalado ou se o navegador suporta a instalação.

**Sem props** – gerencia estado interno.

**Estados visuais:**
- ✅ **Instalável**: Botão ativo com gradiente dourado e label "Instalar"
- ✅ **Instalado**: Card de confirmação verde com ícone de check
- ⚠️ **Indisponível**: Botão cinza (navegador não suporta ou já instalado via outro método)

```tsx
import { InstallApp } from '../.agent/.skill/layout-skill/resources/components/InstallApp';

// Dentro do ProfileScreen → seção Plataforma
<div className="glass rounded-[32px] p-2">
  <InstallApp />
</div>
```

---

### `TouchFeedback`

Wrapper que adiciona feedback visual (opacidade/ripple) ao toque.

```tsx
import { TouchFeedback } from '../.agent/.skill/layout-skill/resources/components/TouchFeedback';

<TouchFeedback onPress={() => doSomething()}>
  <div className="p-4 glass rounded-2xl">Toque aqui</div>
</TouchFeedback>
```

---

## PWA – Estrutura Obrigatória

Para que o app rode em modo standalone, os seguintes arquivos devem existir:

```
public/
├── manifest.json       ← display: "standalone", theme_color, icons
├── sw.js               ← Service Worker com cache estratégico
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

**`index.html` deve conter:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<link rel="manifest" href="/manifest.json" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="theme-color" content="#d4af37" />
```