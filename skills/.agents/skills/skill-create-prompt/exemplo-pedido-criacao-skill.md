# Exemplo Oficial: Pedido Direto de Criacao de Skill

## Comando curto oficial

`crie essa skill -> api-error-investigator, atributos: endpoint, status code, trace-id, ambiente; funções: correlacionar logs, identificar causa raiz, propor correção priorizada`

## Comportamento esperado (automatico completo)

1. Transformar o comando curto em briefing completo.
2. Salvar em `.agents/skills/skill-create-prompt/briefings/api-error-investigator.md`.
3. Criar em `.agents/skills/created_skills/api-error-investigator/` com:
   - `SKILL.md`
   - `agents/openai.yaml`
   - `references/`
   - `assets/`
   - `scripts/`
4. Atualizar:
   - `.agents/skills/_framework/registry/skills-catalog.md`
   - `.agents/skills/_framework/registry/ownership.md`
   - `.agents/skills/_framework/registry/status.md`
5. Validar com `.agents/skills/_framework/skill-checklist.md`.

## Fallback manual (A/B)

Se necessário, usar o fluxo tradicional:

- Janela A: preencher `prompt-para-criar-skills.md` e salvar briefing.
- Janela B: criar skill a partir do briefing salvo.
