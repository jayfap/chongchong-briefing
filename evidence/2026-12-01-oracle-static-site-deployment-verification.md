# Oracle VM 공개 홈페이지 배포 검증

- 검증일: 2026-12-01
- 공개 도메인: `chongchong-briefing.duckdns.org`
- 소스 저장소: `jayfap/chongchong-briefing`
- 정적 파일 원본: `main` 브랜치의 `/docs`

## 배포 구성

| 구성 요소 | 상태 |
|---|---|
| DNS | DuckDNS 도메인이 Oracle VM 공인 IPv4로 해석됨 |
| 웹 서버 | Caddy `v2.11.9`, 공식 SHA-512 체크섬 검증 후 설치 |
| 서비스 | `caddy.service` enabled·active |
| TLS | Let’s Encrypt HTTP-01 검증 및 인증서 발급 성공 |
| VM 방화벽 | HTTP(80), HTTPS(443)만 공개 허용 |
| 콘텐츠 동기화 | `chongchong-briefing-sync.timer` enabled, 15분마다 GitHub `main/docs` 동기화 |

## 외부 검증 결과

| URL | 결과 |
|---|---|
| `http://chongchong-briefing.duckdns.org/` | `308` → HTTPS 정규 URL로 이동 |
| `https://chongchong-briefing.duckdns.org/` | TLS 검증 성공, HTTP `200`, 제목 `총총 브리핑` |
| `https://chongchong-briefing.duckdns.org/privacy/` | TLS 검증 성공, HTTP `200`, 제목 `개인정보처리방침 · 총총 브리핑` |

## 후속 조건

Google OAuth 브랜드 검토용 도메인 소유권은 Google Search Console에서 별도로 실제 검증되어야 한다. 이 배포 검증만으로 Google OAuth 브랜드 검토 통과를 주장하지 않는다.
