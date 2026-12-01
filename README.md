# Marine Inspect v5.0 · 2026-12-02

검토용 PWA. 실제 처분 및 공식 검사결과 판정용 아님.

## 기존 GitHub 저장소 업데이트
- v4에서 업데이트: patch ZIP 압축을 풀고 내부 파일 8개를 기존 저장소 루트에 덮어쓰기. v3 이하에서는 전체 ZIP 사용.
- 공개 저장소에 승인된 자료만 올릴 것. 검사 기록·사진·개인정보 업로드 금지. 실제 저장된 기록은 기기 IndexedDB에 남아 있으며 암호화는 없다. 기존 이력은 같은 웹 주소에서 유지되지만 변경 전에 승인된 방식으로 백업 권장.
- 기존 Pages 주소로 접속하고 새로고침. 헤더 v5.0 표시 확인. 서비스워커 캐시 v5.0으로 변경. 실제 iOS/Android 설치는 별도 확인.

## v5 검토 범위
- 국제항해의 국제총톤수 분리(규칙 제2조제17호), 선박검사증서상 항해구역과 실제 운항·법정 배치해역 분리(선박안전법 제8조).
- 분뇨설비 제14조 및 제정 부칙 제5조제1·2항, 위생설비·부선·외부배출관 특례. 2008년 제정 부칙 제5조제3항 전부는 미검증이라 관련 구선박은 보류. 국제협약 적용은 별도 검증.
- 기름여과장치 제정 부칙 제6조의 종전 제2종유수분리장치 인정(전체 면제 아님). 유해액체물질 제정 부칙 제7조 참고 및 보류.
- 폐기물기록부 제23조 100GT/무인 부선/1시간 이내 예외, 법 제30조의 처리대장 대체. 국내항해 부선 SOPEP 예외 제25조.
- 법 제3조제3항: 국제항해 외국선박에 제32조 적용 제외. 국내 검사·증서 조항 제외와 협약상 증서는 별개이므로 후자는 보류.
- 법 제45조·규칙 제35조 및 별표 23: 공급서·견본 제공 예외, 정기항로 3개월·기타 국내 6개월·그 외 1년(소모까지 1년 미만인 경우), 선내 보관 곤란시 소유자 주된 사무실 보관 특례. 이미 받은 공급서·견본의 의무와 국제협약은 별도 확인.
- 법령 원문 링크 및 판정 이유 표시, 회색 항목도 클릭 가능. 기존 별지, 사용자 제공 별표 3·4·5, 기록·사진·이력·인쇄 기능 유지. 입출항법·보험·NOx·MARPOL 전수 검증 및 법령 자동 업데이트는 미구현. 일부 구선박 및 특수선박은 보류.

## 확인한 법령 원문
- https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1032747167 (해양환경관리법 제3조, 2026.8.28 시행)
- https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20260701&lsiSeq=287033&urlMode=lsInfoP (선박오염방지규칙, 2026.7.1 시행, 부칙)
- https://law.go.kr/LSW/lsLinkCommonInfo.do?lspttninfSeq=65860 (기록부 제23조)
- https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1030391711 (SOPEP 제25조)
- https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=65980 (제35조)
- https://www.law.go.kr/LSW/flDownload.do?bylClsCd=110201&flSeq=157506087&gubun= (별표 23)
- https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032442435 (선박안전법 제8조)
- https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029902091 (선박안전법 시행령 제2조)

## 테스트
`node test-v5.js` : 57개 행 판정 및 3개 서식 선택 테스트. 법률 정확성 자체를 보증하는 테스트는 아님.
