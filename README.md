# stephan-skills

직접 만들어 쓰는 AI 도구용 스킬 모음.

## 구성

```
claude/            Claude Code 스킬 (~/.claude/skills/ 에 연결)
  review-loop/     PR 전에 돌리는 다중 에이전트 검수 루프
  ui-review/       실제 브라우저에서 사용자처럼 조작하며 여러 데이터·화면 조건으로 UI를 검수
  mvp-ui-design/   디자인 시스템이 없는 MVP 단계에서 UX 이론과 국내 앱 패턴을 근거로 초기 UI를 잡음
  api-spec-first/  새 API를 코드보다 먼저 흐름·비즈니스 룰·API 명세·DB 설계로 정리하고 승인받은 뒤 구현
install.sh         claude/ 의 스킬을 ~/.claude/skills/ 에 심볼릭 링크로 연결
```

`review-loop`는 diff에 화면 코드가 있으면 `ui-review`의 절차를 UI 리뷰 관점으로 쓴다.

## 동기화 방식

이 레포가 원본이다. `~/.claude/skills/<스킬>`은 이 레포의 `claude/<스킬>`을 가리키는 심볼릭 링크라서,
Claude Code가 스킬을 수정하면 곧바로 이 레포의 파일이 바뀐다. 커밋·push만 하면 된다.

## 새 환경에서 설정

```bash
git clone https://github.com/Stephan1226/stephan-skills.git ~/stephan-skills
~/stephan-skills/install.sh
```

- 이미 같은 이름의 실제 폴더가 `~/.claude/skills/`에 있으면 지우지 않고 `<이름>.bak.<시각>`으로 옮긴 뒤 링크한다.
- 다른 위치에 연결하려면 `CLAUDE_SKILLS_DIR=/경로 ./install.sh`.
- Windows는 심볼릭 링크 대신 폴더를 복사하거나, 개발자 모드에서 `mklink /D`로 연결한다.

## 평소 사용

스킬을 고친 뒤:

```bash
cd ~/stephan-skills && git add -A && git commit -m "update skills" && git push
```

다른 환경에서 받아오기:

```bash
cd ~/stephan-skills && git pull && ./install.sh
```

새 스킬을 추가할 때는 `claude/<새 스킬>/SKILL.md`를 만들고 `./install.sh`를 다시 실행한다.
이미 `~/.claude/skills/`에서 만든 스킬이라면 `claude/`로 옮긴 뒤 `./install.sh`를 실행하면 링크로 바뀐다.

## 라이선스

MIT
