# Workflow Rules

## Fluxo padrao

1. Janela A: definir atribuicoes e funcoes no formato `chave = valor`.
2. Salvar briefing em `.agents/skills/skill-create-prompt/briefings/<nome-da-skill>.md`.
3. Janela B: criar a skill em `.agents/skills/created_skills/<nome-da-skill>/`.
4. Validar com `skill-checklist.md`.
5. Atualizar `registry/skills-catalog.md`, `registry/ownership.md` e `registry/status.md`.

## Qualidade

- Explicitar pre-condicoes.
- Definir saidas esperadas.
- Registrar limitacoes conhecidas.
- Garantir que pastas existam mesmo sem conteudo funcional inicial.
