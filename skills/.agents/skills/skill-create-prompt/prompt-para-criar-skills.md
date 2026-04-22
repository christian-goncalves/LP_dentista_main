## Prompt base para criação de Skill (formato chave = valor)

$objetivo = Criar uma skill seguindo o padrão do framework de skills

$contexto = [Descreva o problema que a skill resolve]

$nome_da_skill = [Nome curto e descritivo]

$escopo_uso = [Quando usar a skill]

$escopo_nao_uso = [Quando NÃO usar a skill]

$workflow = [Passo a passo claro de execução da skill]

$entradas = [Quais dados/arquivos/contexto a skill espera receber]

$formato_saida = [Como deve ser a resposta: lista, relatório, checklist, etc.]

$recursos_references = [Documentações ou conteúdos de apoio necessários]

$recursos_assets = [Templates, exemplos ou modelos reutilizáveis]

$recursos_scripts = [Scripts ou automações necessárias, se houver]

$criterios_ativacao = [Como a skill deve ser acionada: implícito, explícito ou ambos]

$boas_praticas = [Diretrizes que a skill deve seguir]

$restricoes = [Limitações e o que a skill deve evitar]

$idioma = [Idioma da resposta, ex: pt-BR]

$formato_resposta = [Estrutura final obrigatória da resposta]

---

## Modo recomendado (1 comando)

Entrada oficial:

`crie essa skill -> <nome-da-skill>, atributos: <...>; funções: <...>`

Para regras de expansão, use:

- `.agents/skills/skill-create-prompt/briefings/transformacao-input-rapido.md`

---

## Instrução final

Crie a skill de forma:
- objetiva
- reutilizável
- padronizada
- compatível com ativação implícita pelo Codex

---

## Fallback manual (2 janelas)

### Saída obrigatória da Janela A

Retorne somente:

1. Bloco `chave = valor` completo, sem omissões.
2. `nome_final_da_skill` em `kebab-case`.
3. `resumo_implementacao` com no máximo 8 linhas.

Não gerar arquivos nesta etapa.

### Próximo passo obrigatório (Janela B)

Salvar a saída da Janela A em:

`.agents/skills/skill-create-prompt/briefings/<nome-final-da-skill>.md`

Depois solicitar na Janela B:

`Use o briefing em .agents/skills/skill-create-prompt/briefings/<nome-final-da-skill>.md + o framework em .agents/skills/_framework para criar a skill em .agents/skills/created_skills/<nome-final-da-skill>/ com SKILL.md, agents/openai.yaml, references/, assets/ e scripts/.`
