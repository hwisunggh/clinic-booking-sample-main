# clinic-booking-sample

가상 서비스 「클리닉예약」의 실습용 샘플 저장소입니다. 병·의원 예약 앱의 일부만 옮겨 왔습니다.
저장소 루트에서 `python3 -m http.server 8080 --bind 127.0.0.1` 실행 후 브라우저에서 `http://127.0.0.1:8080`을 엽니다.
상단에서 시점을 바꿔 가상 예약 취소와 마감 후 문의 흐름을 확인합니다. 취소는 화면에만 반영됩니다.

## 저장소 지도

| 무엇을 찾나 | 어디를 보나 | 들어 있는 것 |
|---|---|---|
| 정책 값 | `src/config/` | 서비스 규칙을 숫자로 정해 둔 파일. `policy.js`는 예약 규칙, `session.js`는 로그인 유지 시간 |
| 화면 | `src/features/booking/` | 환자가 보는 예약 화면. `MyBookings.js`(내 예약 목록), `BookingDetail.js`(예약 상세), `cancel.js`(취소 가능 여부 판단) |
| 관리자 화면 | `src/features/admin/` | 병원 관리자가 보는 통계 |
| 알림 발송 | `src/features/reminder/` | 리마인드 문자를 언제 보낼지 정하는 코드 |
| 화면 문구 | `src/i18n/ko.json` | 버튼·안내·오류·FAQ 문구. 화면 코드는 `t("cancel.notice")`처럼 키로 꺼내 씁니다 |
| 알림 문구 | `templates/` | `sms/` 문자, `push/` 푸시, `email/` 메일 템플릿 |
| 약관·문서 | `docs/` | 이용약관 발췌 |

```
clinic-booking-sample/
├─ src/
│  ├─ config/          정책 값
│  ├─ features/
│  │  ├─ booking/      예약 화면과 취소 규칙
│  │  ├─ admin/        관리자 통계
│  │  └─ reminder/     알림 발송 시점
│  └─ i18n/            화면 문구
├─ templates/          문자·푸시·메일 문구
└─ docs/               약관
```

## 읽는 요령

- 숫자로 된 규칙은 먼저 `src/config/`에서 찾고, 그 이름을 다시 검색해 어디서 쓰는지 따라갑니다.
- 같은 숫자라도 뜻이 다를 수 있습니다. 변수 이름과 주석을 같이 읽습니다.
- 사용자에게 보이는 글은 `src/i18n/`과 `templates/`, `docs/`에 나뉘어 있습니다. 숫자 대신 말로 적힌 표현도 있습니다.
# clinic-booking-sample-main
