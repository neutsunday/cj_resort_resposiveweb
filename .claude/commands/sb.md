---
description: 스토리북 개발 서버를 띄우고 브라우저로 연다 (포트 6006)
allowed-tools: Bash(lsof:*), Bash(pnpm storybook:*), Bash(npm run storybook:*), Bash(which:*), Bash(open:*), Bash(curl:*)
---

스토리북을 연다. 순서대로 한다.

1. `lsof -nP -iTCP:6006 -sTCP:LISTEN`으로 이미 떠 있는지 확인한다.
2. 떠 있지 않으면 `pnpm storybook`을 백그라운드로 실행한다. `which pnpm`이 비어 있으면 `npm run storybook`로 대신 실행한다 (스토리북은 `-- --no-open`을 붙인다) (Bash `run_in_background: true`). 서버가 응답할 때까지 `curl -s -o /dev/null -w '%{http_code}' http://localhost:6006`로 확인한다.
3. `open http://localhost:6006`으로 브라우저를 연다.
4. 결과를 한 줄로 알린다: 새로 띄웠는지, 이미 떠 있었는지, 주소.

실행에 실패하면 에러 출력의 핵심 줄을 그대로 보여준다.
