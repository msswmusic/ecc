# CLAUDE.md

Instrukce pro Claude Code v tomto projektu. Vyplňte části v hranatých závorkách.

## O projektu

[Jednou dvěma větami: co aplikace dělá a pro koho.]

## Stack

- Jazyk / runtime: [např. TypeScript, Node 20]
- Framework: [např. Next.js 15]
- Databáze: [např. PostgreSQL přes Prisma]
- Testy: [např. Vitest + Playwright]

## Příkazy

```bash
[npm install]      # instalace
[npm run dev]      # vývojový server
[npm test]         # testy
[npm run lint]     # lint
[npm run build]    # build
```

## Pravidla

- Před commitem musí projít testy a lint.
- Nová funkce = nový test.
- Žádná tajemství (API klíče, hesla) v kódu ani v commitech; používejte `.env`.
- Malé, čitelné funkce; raději více souborů než jeden obří.
- Commit zprávy: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`).

## Struktura

[Kde co je, např. `src/app` stránky, `src/lib` sdílená logika, `tests/` testy.]

## Postup práce

1. Větší úkol → nejdřív `/plan`.
2. Implementace → `/tdd`.
3. Hotovo → `/review`, pak `/commit`.
