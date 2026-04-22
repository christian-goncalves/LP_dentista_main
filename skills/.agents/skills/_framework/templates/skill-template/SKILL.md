---
name: skill-template
description: Template base para criar novas skills com padrao de escopo, fluxo e validacao. Use quando precisar iniciar uma skill reutilizavel para um dominio especifico.
---

# Objetivo

Definir um fluxo claro para executar tarefas do dominio da skill.

# Entradas

- Pedido do usuario
- Contexto de projeto

# Fluxo

1. Confirmar escopo da solicitacao.
2. Coletar contexto minimo necessario.
3. Executar passos do dominio.
4. Validar saida e riscos.

# Saidas

- Resultado executavel
- Resumo curto de decisoes

# Recursos

- `references/`: regras e docs especificas
- `scripts/`: automacoes repetiveis
- `assets/`: templates/arquivos de apoio
