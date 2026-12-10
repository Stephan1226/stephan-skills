#!/usr/bin/env bash
# claude/ 안의 스킬을 ~/.claude/skills/ 에 심볼릭 링크로 연결한다.
# 여러 번 실행해도 안전하다. 새 스킬을 추가했을 때도 다시 실행하면 된다.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$REPO_DIR/claude"
DEST="${CLAUDE_SKILLS_DIR:-$HOME/.claude/skills}"

mkdir -p "$DEST"

for dir in "$SRC"/*/; do
  name="$(basename "$dir")"
  target="$DEST/$name"
  src="${dir%/}"

  if [ -L "$target" ]; then
    if [ "$(readlink "$target")" = "$src" ]; then
      echo "ok      $name"
      continue
    fi
    ln -sfn "$src" "$target"
    echo "relink  $name"
  elif [ -e "$target" ]; then
    # 링크가 아닌 실제 폴더가 있으면 지우지 않고 백업해 둔다.
    backup="$target.bak.$(date +%Y%m%d%H%M%S)"
    mv "$target" "$backup"
    ln -s "$src" "$target"
    echo "backup  $name -> $(basename "$backup")"
  else
    ln -s "$src" "$target"
    echo "link    $name"
  fi
done
