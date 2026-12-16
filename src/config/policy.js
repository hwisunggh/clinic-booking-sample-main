// 예약 정책 값
// 서비스 규칙을 숫자로 정해 두는 곳입니다. 화면과 알림은 여기 값을 가져다 씁니다.

// 진료 몇 시간 전까지 앱에서 예약을 취소할 수 있는지
export const CANCEL_DEADLINE_HOURS = 24;

// 한 사람이 동시에 잡아 둘 수 있는 예약 수
export const MAX_ACTIVE_BOOKINGS = 3;

// 노쇼가 몇 번 쌓이면 예약을 제한하는지
export const NO_SHOW_LIMIT = 2;
