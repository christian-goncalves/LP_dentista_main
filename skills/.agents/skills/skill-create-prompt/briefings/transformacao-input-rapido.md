# Transformacao: Input Rapido -> Briefing Expandido

## Regra de mapeamento

- `nome` -> `$nome_da_skill`
- `atributos` -> `$entradas` e complemento de `$contexto`
- `funções` -> `$workflow` e complemento de `$formato_saida`

## Defaults obrigatorios

- `$objetivo = Criar uma skill seguindo o padrão do framework de skills`
- `$idioma = pt-BR`
- `$criterios_ativacao = implícito e explícito`
- `$boas_praticas = evidência, clareza, rastreabilidade e priorização por impacto`
- `$restricoes = não inventar requisitos sem base; não omitir limitações`

## Processo automatico esperado

1. Receber linha curta.
2. Expandir para briefing completo (`chave = valor`).
3. Salvar em `briefings/<nome-da-skill>.md`.
4. Criar skill em `.agents/skills/created_skills/<nome-da-skill>/`.
5. Atualizar registry (`skills-catalog.md`, `ownership.md`, `status.md`).
6. Validar com `.agents/skills/_framework/skill-checklist.md`.
