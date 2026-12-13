# Manual — Desejo de Intimidade

> Escrito para a Vetorial Tech. Não contém segredos: só diz ONDE ficam. Visão de todos os apps: Manual da Vetorial Tech (Drive).

Loja online (Cloudflare Worker + D1) e app de celular (Capacitor).

## Onde fica cada coisa
- `loja/`: site (React + Vite), `worker/`, `migrations/`, `wrangler.toml`. Cobrança pela InfinitePay. Fluxos `loja.yml`, `loja-conferir.yml`, `loja-logs.yml`.
- `nativo/`, `web/`, `assets/`: app (confirmação 18+, contas salvas, ícone discreto, trava com digital, avisos pelo Firebase). Fluxos `apk-android.yml`, `enviar-apk-site.yml`.
- `enviar-chaves-venus.yml` passa chaves para a Vênus: só mexa se souber o motivo.


## Como voltar atrás se algo quebrar
- No GitHub: aba **Actions** mostra o fluxo vermelho; **Code › Commits** mostra o commit culpado; abra o commit e toque em **⋯ › Revert** (cria um commit novo que desfaz o anterior).
- O número da versão sempre sobe: a versão boa volta como número novo, nunca se republica um número antigo.
- Banco de dados e dados dos usuários não voltam com o código (migrações só andam para frente).

## Movimentações importantes
Uma linha por mudança que valha lembrar (a mais nova em cima). O Painel Dev também mostra os últimos commits automaticamente.

| Data | O que mudou | Onde |
| --- | --- | --- |
| 2026-12-13 | Acabamentos pós-deploy da loja: rodapé sem frase de pagamento duplicada, produto esgotado com um único botão desabilitado e imagem menos vazia, correção de espaçamento em Trocas e barra do carrossel de promoções discreta | `loja/src/components/LojaFooter.tsx`, `loja/src/pages/produto.$id.tsx`, `loja/src/pages/produto.module.css`, `loja/src/pages/trocas.tsx`, `loja/src/pages/_index.module.css` |
| 2026-12-12 | Leva de confiança/SEO da loja: depoimentos só com avaliações reais, esgotado consistente, categorias vazias ocultas, carregamento inicial, privacidade Cloudflare/Mayvis, páginas de confiança indexáveis, navegação mobile e rodapé público reutilizável | `loja/src`, `loja/index.html`, `loja/web/main.tsx` |
| 2026-11-27 | Manual criado | `MANUAL.md` |
