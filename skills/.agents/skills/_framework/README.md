# Framework de Skills

Este framework padroniza como criar, revisar, evoluir e desativar skills no projeto.

## Estrutura

- `principles/`: regras centrais de naming, escopo, fluxo e ativacao.
- `templates/`: base para novas skills.
- `registry/`: catalogo, ownership e status das skills.
- `examples/`: exemplos de referencia.

## Uso rapido

1. Janela A: gerar briefing em `.agents/skills/skill-create-prompt/briefings/<nome-da-skill>.md`.
2. Janela B: criar skill em `.agents/skills/created_skills/<nome-da-skill>/`.
3. Preencher `SKILL.md` e `agents/openai.yaml`.
4. Validar com `skill-checklist.md`.
5. Registrar em `registry/skills-catalog.md`, `registry/ownership.md` e `registry/status.md`.
