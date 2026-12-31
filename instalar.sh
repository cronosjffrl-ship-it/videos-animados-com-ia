#!/usr/bin/env bash
# Instala as skills na máquina em que o Claude está rodando (feito para a nuvem).
#   bash instalar.sh                 só a videos-animados-com-ia
#   bash instalar.sh --todas         ela e as skills de outros autores, baixadas do repositório original de cada um
#   DESTINO=/outra/pasta bash instalar.sh
# Não apaga nem troca skill de outro autor que já exista com o mesmo nome.
set -u
AQUI="$(cd "$(dirname "$0")" && pwd)"
DESTINO="${DESTINO:-$HOME/.claude/skills}"
export GIT_TERMINAL_PROMPT=0 GIT_LFS_SKIP_SMUDGE=1
mkdir -p "$DESTINO" || { echo "ERRO  não consigo escrever em $DESTINO"; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT

mkdir -p "$DESTINO/videos-animados-com-ia" && cp -R "$AQUI/videos-animados-com-ia/." "$DESTINO/videos-animados-com-ia/" \
  && echo "ok      videos-animados-com-ia" || { echo "FALHOU  videos-animados-com-ia"; exit 1; }
[ "${1:-}" = "--todas" ] || { echo "Pasta: $DESTINO"; exit 0; }

# repositório: pastas a copiar
LISTA='heygen-com/hyperframes: skills/hyperframes skills/hyperframes-cli skills/hyperframes-registry skills/media-use skills/reverse-any-video
remotion-dev/skills: skills/remotion-best-practices skills/remotion-create skills/remotion-captions skills/remotion-multimedia skills/remotion-render
greensock/gsap-skills: skills/gsap-core skills/gsap-timeline
emilkowalski/skills: skills/emil-design-eng skills/animation-vocabulary
LottieFiles/motion-design-skill: skills/motion-design
diffusionstudio/lottie: skills/text-to-lottie
NousResearch/hermes-agent: skills/creative/manim-video
affaan-m/everything-claude-code: skills/video-editing
kajisho5/ffmpeg-skill: skills/ffmpeg-skill
bradautomates/claude-video: skills/watch
anthropics/claude-plugins-official: plugins/frontend-design/skills/frontend-design
obra/superpowers: skills/*'

baixa() {
  repo="$1"; shift; d="$TMP/$(echo "$repo" | tr / _)"
  if ! git clone -q --depth 1 --filter=blob:none --sparse "https://github.com/$repo" "$d" 2>"$d.erro"; then
    echo "FALHOU  $repo: $(tail -1 "$d.erro" | cut -c1-200)"; return
  fi
  set -f; pastas=""; for p in "$@"; do pastas="$pastas ${p%/\*}"; done
  git -C "$d" sparse-checkout set $pastas 2>"$d.erro" || { echo "FALHOU  $repo: $(tail -1 "$d.erro" | cut -c1-200)"; return; }
  set +f
  for p in "$@"; do for s in "$d"/$p; do
    n="$(basename "$s")"
    if [ ! -f "$s/SKILL.md" ]; then [ "$p" = 'skills/*' ] || echo "FALHOU  $n: não achei o SKILL.md em $repo"; continue; fi
    if [ -e "$DESTINO/$n" ]; then echo "existia $n"; continue; fi
    cp -R "$s" "$DESTINO/$n" && echo "ok      $n" || echo "FALHOU  $n: não copiei"
  done; done
}
while IFS=: read -r repo pastas; do set -f; set -- $pastas; set +f; baixa "$repo" "$@" & done <<< "$LISTA"
wait
echo "Pasta: $DESTINO ($(ls -d "$DESTINO"/*/SKILL.md | wc -l | tr -d ' ') skills)"
