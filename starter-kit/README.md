# Claude Code Starter Kit

Malá sada, kterou zkopírujete do libovolného projektu. Claude Code díky ní
hned umí plánovat, psát testy, dělat review a sám formátuje upravené soubory.

## Co je uvnitř

```
starter-kit/
├── CLAUDE.md                         # šablona instrukcí pro projekt (vyplňte)
└── .claude/
    ├── settings.json                 # oprávnění + hook pro formátování
    ├── agents/
    │   ├── planner.md                # rozplánuje úkol na kroky
    │   ├── code-reviewer.md          # zkontroluje změny
    │   └── test-writer.md            # napíše testy (TDD)
    ├── commands/
    │   ├── plan.md                   # /plan <úkol>
    │   ├── review.md                 # /review
    │   ├── tdd.md                    # /tdd <funkce>
    │   └── commit.md                 # /commit
    ├── skills/
    │   └── project-conventions/
    │       └── SKILL.md              # konvence projektu (vyplňte)
    └── hooks/
        └── format-on-edit.js         # po úpravě souboru spustí Prettier, pokud je v projektu
```

## Instalace

```bash
# z kořene tohoto repozitáře
cp -r starter-kit/.claude  /cesta/k/vasemu/projektu/
cp    starter-kit/CLAUDE.md /cesta/k/vasemu/projektu/
```

Pak v projektu:

1. Vyplňte `CLAUDE.md` (stack, příkazy pro build/test, pravidla).
2. Upravte `.claude/skills/project-conventions/SKILL.md` podle svých zvyklostí.
3. Spusťte `claude` a zkuste `/plan přidat přihlášení`.

## Jak to používat

| Příkaz | Co udělá |
|--------|----------|
| `/plan <úkol>` | Agent `planner` projde kód a navrhne kroky. Nic nemění, dokud plán neschválíte. |
| `/tdd <funkce>` | Nejdřív padající test, pak minimální implementace, pak refaktor. |
| `/review` | Agent `code-reviewer` projde `git diff` a seřadí nálezy podle závažnosti. |
| `/commit` | Navrhne commit zprávu ve stylu Conventional Commits a po potvrzení commitne. |

Agenty můžete volat i přímo: „použij agenta code-reviewer na src/api“.

## Hook

`format-on-edit.js` se spustí po každém `Edit`/`Write`. Pokud projekt má
`node_modules/.bin/prettier`, naformátuje upravený soubor. Jinak nedělá nic.
Nikdy neblokuje práci: při chybě vždy skončí s kódem 0.

## Přizpůsobení

- Další agent: zkopírujte soubor v `agents/` a změňte `name`, `description` a `tools`.
- Další příkaz: nový `.md` v `commands/`; text za příkazem je v `$ARGUMENTS`.
- Oprávnění: `permissions.allow` / `deny` v `settings.json`.
