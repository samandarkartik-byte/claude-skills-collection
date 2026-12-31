#!/usr/bin/env bash
# Copies skills into Claude's folder. It never replaces one you already have unless you add --update, and then it keeps the old one.
#   bash install.sh --list                 shows the groups
#   bash install.sh websites 3d            installs those groups
#   bash install.sh all                    installs every group, and fetches the rest from their makers
#   add --agents for the 284 helper agents, --update to replace skills you already have
set -u
here="$(cd "$(dirname "$0")" && pwd)"
home="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
old="$home/replaced-skills/$(date +%Y-%m-%d-%H%M%S)"
groups=(); agents=0; update=0; added=0; kept=0; replaced=0; failed=0

put() { # folder or file, where it goes
  local name; name="$(basename "$1")"
  if [ -e "$2/$name" ]; then
    if [ "$update" = 0 ]; then kept=$((kept + 1)); return; fi
    mkdir -p "$old/$(basename "$2")" && mv "$2/$name" "$old/$(basename "$2")/" || { failed=$((failed + 1)); return; }
    replaced=$((replaced + 1))
  else added=$((added + 1)); fi
  mkdir -p "$2" && cp -R "$1" "$2/" || { echo "Could not copy $name"; failed=$((failed + 1)); }
}

fetch() { # repository, folder inside it, skills
  local repo="$1" at="$2" tmp s need=0; shift 2
  for s in "$@"; do [ -e "$home/skills/$s" ] && [ "$update" = 0 ] && kept=$((kept + 1)) || need=1; done
  [ "$need" = 0 ] && return
  tmp="$(mktemp -d)"; echo "Fetching $* from github.com/$repo"
  if git clone -q --depth 1 --filter=blob:none --sparse "https://github.com/$repo" "$tmp/r" && git -C "$tmp/r" sparse-checkout set "$at"; then
    for s in "$@"; do
      if [ ! -f "$tmp/r/$at/$s/SKILL.md" ]; then echo "$s is no longer at github.com/$repo"; failed=$((failed + 1)); continue; fi
      [ -e "$home/skills/$s" ] && [ "$update" = 0 ] && continue
      [ -f "$tmp/r/LICENSE" ] && [ ! -e "$tmp/r/$at/$s/LICENSE" ] && cp "$tmp/r/LICENSE" "$tmp/r/$at/$s/"
      put "$tmp/r/$at/$s" "$home/skills"
    done
  else echo "Could not reach github.com/$repo"; failed=$((failed + $#)); fi
  rm -rf "$tmp"
}

for a in "$@"; do case "$a" in
  --list) for g in "$here"/skills/*/; do echo "$(basename "$g") ($(ls "$g" | wc -l | tr -d ' '))"; done; echo "from-makers (7, fetched from their own pages)"; exit ;;
  --agents) agents=1 ;; --update) update=1 ;;
  all) for g in "$here"/skills/*/; do groups+=("$(basename "$g")"); done; groups+=(from-makers) ;;
  from-makers) groups+=("$a") ;;
  *) [ -n "$a" ] && [ -d "$here/skills/$a" ] || { echo "There is no group called '$a'. See: bash install.sh --list"; exit 1; }; groups+=("$a") ;;
esac; done
[ "${#groups[@]}" = 0 ] && [ "$agents" = 0 ] && { sed -n '2,6s/^# *//p' "$0"; exit 1; }

for g in ${groups[@]+"${groups[@]}"}; do
  if [ "$g" = from-makers ]; then
    fetch kaankiziltug/logo-design-skill skills logo-design
    fetch Motionsites-AI/claude-skill plugins/motionsites-web-builder/skills motionsites-web-builder
    fetch heygen-com/hyperframes skills hyperframes hyperframes-cli hyperframes-registry media-use
    fetch lemomo-ai/lemo-opuscar plugin/skills lemo-opuscar
  else for s in "$here/skills/$g"/*/; do put "${s%/}" "$home/skills"; done; fi
done
[ "$agents" = 1 ] && for f in "$here"/agents/*.md; do put "$f" "$home/agents"; done

echo "Added: $added. Already there, left alone: $kept. Replaced: $replaced. Failed: $failed."
[ "$replaced" -gt 0 ] && echo "The old versions are in $old"
echo "Start a new Claude chat to use them."
[ "$failed" = 0 ]
