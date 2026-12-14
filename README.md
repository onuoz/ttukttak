# 뚝딱

AI로 만든 게임, 앱, 웹사이트를 링크 하나로 올리고, 누르면 뚝딱 안에서 바로 플레이하는 곳.

https://jayjunhyoung-crypto.github.io/ttukttak/

## 구조
- `index.html` 화면과 스타일
- `app.js` 동작 전부 (로그인, 올리기, 랭킹, 플레이어)
- `assets/` 작품 표지 같은 그림
- 데이터는 Supabase 프로젝트 `jayjunhyoung's Project`의 `tt_`로 시작하는 테이블에 있어요 (tt_profiles, tt_works, tt_likes, tt_plays, tt_reports)
- 링크 검사는 Supabase Edge Function `tt-check`가 해요. 사이트가 실제로 열리는지, 다른 페이지 안에 띄울 수 있는지 확인해요

## 작품이 사이트 안에서 열리는 방식
작품 주소를 iframe으로 띄워요. 사이트가 X-Frame-Options나 frame-ancestors로 막아둔 경우엔 새 탭으로 열려요.
같은 jayjunhyoung-crypto.github.io 아래에 있는 게임은 뚝딱 안에서 해도 기록이 그대로 이어져요.
