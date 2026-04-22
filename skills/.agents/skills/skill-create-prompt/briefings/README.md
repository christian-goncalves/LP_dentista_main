# Briefings

Diretório oficial de entrada e expansão para criação de skill.

## Fluxo padrao (1 comando)

1. Receber comando curto: `crie essa skill -> nome, atributos, funções`.
2. Expandir para briefing completo no formato `chave = valor`.
3. Salvar em `briefings/<nome-da-skill>.md`.
4. Criar skill em `.agents/skills/created_skills/<nome-da-skill>/`.
5. Atualizar registry e validar checklist.

## Arquivos de apoio

- `input-rapido-template.md`: contrato da entrada curta.
- `transformacao-input-rapido.md`: regras de mapeamento e defaults.
- `briefing-expandido-template.md`: estrutura final do briefing.
- `skill-briefing-template.md`: fallback manual (preenchimento campo a campo).
