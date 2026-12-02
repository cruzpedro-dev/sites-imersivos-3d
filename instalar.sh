#!/usr/bin/env bash
# Instala (ou atualiza) as skills e os agentes desta coleção no Claude Code
# (macOS, Linux ou Git Bash no Windows).
#
# Uso, dentro da pasta do repositório:
#   bash instalar.sh
#
# - Cada pasta de skills/ vai para ~/.claude/skills/ (substitui a versão antiga inteira).
# - Cada arquivo de agentes/ vai para ~/.claude/agents/.
# - Rode de novo depois de cada "git pull".
# - Uma skill instalada que tenha o arquivo ".copia-local" dentro NÃO é substituída
#   (é uma versão adaptada só deste computador; atualize à mão).
# - Skills e agentes que não são desta coleção não são tocados.
set -euo pipefail

origem="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
dest_skills="$HOME/.claude/skills"
dest_agentes="$HOME/.claude/agents"
mkdir -p "$dest_skills" "$dest_agentes"

echo "Skills:"
for pasta in "$origem"/skills/*/; do
  pasta="${pasta%/}"
  nome="$(basename "$pasta")"
  alvo="$dest_skills/$nome"
  if [ -f "$alvo/.copia-local" ]; then
    echo "  - $nome  (pulada: cópia local deste computador, atualize à mão)"
    continue
  fi
  rm -rf "$alvo"
  cp -R "$pasta" "$alvo"
  echo "  + $nome"
done

echo "Agentes:"
for arquivo in "$origem"/agentes/*.md; do
  [ -e "$arquivo" ] || continue
  cp "$arquivo" "$dest_agentes/"
  echo "  + $(basename "$arquivo")"
done

echo
echo "Pronto. Abra uma conversa nova no Claude Code para ele carregar as skills."
