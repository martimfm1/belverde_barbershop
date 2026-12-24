# Cortes Belverde

Website institucional da barbearia, desenvolvido com Next.js App Router e TypeScript.

## Desenvolvimento

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm start
```

## SEO e publicação

O projeto inclui metadados para pesquisa e partilha social, dados estruturados `BarberShop`, favicon SVG, manifest, imagem Open Graph, `robots.txt` e sitemap.

Enquanto o site for uma demonstração e o domínio final não estiver confirmado, mantém `NEXT_PUBLIC_SITE_URL` vazio. Nesse estado:
- as páginas incluem a indicação `noindex`, para não aparecerem nos resultados de pesquisa;
- não é publicado um URL canónico provisório;
- o sitemap fica vazio e o `robots.txt` não anuncia um sitemap.

Quando o cliente confirmar o domínio:

1. Define `NEXT_PUBLIC_SITE_URL` nas variáveis de ambiente da Vercel, com o URL público completo (por exemplo, `https://www.exemplo.pt`).
2. Usa o mesmo valor no ambiente de produção e volta a fazer deploy.
3. Confirma `/robots.txt`, `/sitemap.xml`, os metadados da página e a imagem `/opengraph-image`.
4. Configura o Google Search Console e submete o sitemap.
5. Confirma que o Perfil de Empresa no Google pertence ao cliente e que morada, telefone, horário, categoria e ligação para o site coincidem com os dados reais.

## Dados a validar antes de publicar

- Confirmar o domínio final e definir `NEXT_PUBLIC_SITE_URL`.
- Confirmar os preços apresentados na tabela de serviços.
- Adicionar fotografias reais da barbearia e do Gustavo, com autorização.
- Confirmar que o Perfil de Empresa no Google está verificado e atualizado.
- Confirmar os dados de contacto e horário antes da publicação.

O site usa os dados fornecidos: Praceta Gladíolos, 6, 2845-486 Amora; +351 937 069 424; segunda a sábado, 09:00–19:00; domingo fechado.
