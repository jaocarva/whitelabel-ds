# Whitelabel DS

Starter white-label baseado em **shadcn/ui** (preset `base-nova`, com [Base UI](https://base-ui.com) por baixo) + Next.js 15 + Tailwind v4. Fork, rebrand em ~15min, deploy.

Feito pra encurtar o setup de freelas: você já cai num app funcional com 42 componentes prontos e tokens semânticos isolados num único arquivo.

## Como usar em um novo freela

```bash
gh repo create cliente-xyz --template jaocarva/whitelabel-ds --public --clone
cd cliente-xyz
npm install
npm run dev
```

Abre `http://localhost:3000` → você já vê o catálogo de componentes.

## Rebrand em 15 minutos

1. **Edite `src/app/theme.css`** — é o único ponto de override de tokens do cliente (primary, accent, destructive, radius). Base neutra fica intocada em `globals.css`.
2. **Update `package.json`** → troca `"name"` pro cliente.
3. **Update `src/app/layout.tsx`** → `metadata.title` e `metadata.description`.
4. **Update `src/app/page.tsx`** → substitui o catálogo pela home real (ou mantém como referência interna).
5. **(Opcional) Duplicar Figma master** → sua conta → aplica os mesmos valores nas Variables de cor/radius pra bater com `theme.css`.
6. `npm run dev` → conferir que o catálogo mudou de cara.

## Onde estão as coisas

- `src/app/theme.css` → **tokens do cliente** (edite aqui)
- `src/app/globals.css` → base neutra do shadcn (não mexer sem motivo)
- `src/app/layout.tsx` → shell HTML + `TooltipProvider`
- `src/app/page.tsx` → catálogo de referência
- `src/components/ui/*.tsx` → 42 componentes copiados via shadcn CLI (edite direto, sem wrapper)
- `components.json` → config do shadcn CLI (adicionar mais componentes: `npx shadcn@latest add <nome>`)

## Componentes inclusos (42)

accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, button, calendar, card, carousel, checkbox, collapsible, command, context-menu, dialog, drawer, dropdown-menu, hover-card, input, input-group, input-otp, label, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, separator, sheet, skeleton, slider, switch, table, tabs, textarea, toggle, toggle-group, tooltip.

## Notas importantes

- **Não é Radix.** Preset `base-nova` usa [`@base-ui/react`](https://base-ui.com). API principal: `render={<Button/>}` no lugar de `asChild`. Alguns componentes têm props diferentes das que aparecem na doc antiga do shadcn/Radix (ex: `Accordion` sem `type="single"`, `ToggleGroup` com `multiple` boolean).
- **Filosofia shadcn preservada:** componentes vivem no seu repo, você edita direto. Sem wrapper, sem abstração.
- **Sem registry próprio.** Se acumular padrões repetidos entre freelas, aí vira registry.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn CLI (preset `base-nova`)
- Base UI + lucide-react
