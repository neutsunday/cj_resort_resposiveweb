---
description: Vite 개발 서버를 띄우고 브라우저로 연다 (포트 5173)
allowed-tools: Bash(lsof:*), Bash(pnpm dev:*), Bash(npm run dev:*), Bash(which:*), Bash(open:*), Bash(curl:*)
---

개발 서버를 연다. 순서대로 한다.

1. `lsof -nP -iTCP:5173 -sTCP:LISTEN`으로 이미 떠 있는지 확인한다.
2. 떠 있지 않으면 `pnpm dev`를 백그라운드로 실행한다. `which pnpm`이 비어 있으면 `npm run dev`로 대신 실행한다 (Bash `run_in_background: true`). 출력에 나온 Local 주소를 쓴다. 5173이 사용 중이면 Vite가 다른 포트를 고르므로 출력의 주소를 따른다.
3. 서버가 응답하면 `open {주소}`로 브라우저를 연다.
4. 결과를 한 줄로 알린다: 새로 띄웠는지, 이미 떠 있었는지, 주소.

실행에 실패하면 에러 출력의 핵심 줄을 그대로 보여준다.
