# Skill Create Prompt

Este diretório padroniza criação de skills com comando curto e execução completa.

## Ponto unico de entrada

- `exemplo-pedido-criacao-skill.md`

## Comando oficial (1 linha)

`crie essa skill -> <nome-da-skill>, atributos: <...>; funções: <...>`

## Fluxo automatico esperado

1. Expandir comando curto para briefing completo.
2. Salvar briefing em `briefings/<nome-da-skill>.md`.
3. Criar skill em `.agents/skills/created_skills/<nome-da-skill>/`.
4. Atualizar registry (`skills-catalog.md`, `ownership.md`, `status.md`).
5. Validar com `.agents/skills/_framework/skill-checklist.md`.

## Arquivos principais

- `prompt-para-criar-skills.md`
- `briefings/input-rapido-template.md`
- `briefings/transformacao-input-rapido.md`
- `briefings/briefing-expandido-template.md`

## Fallback

O fluxo manual Janela A/B continua disponível para casos especiais.
