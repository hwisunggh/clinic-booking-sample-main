// 병원 관리자 화면 · 예약 통계
// 「최근 24시간 예약」 카드에 들어갈 숫자를 셉니다.

const RECENT_WINDOW_HOURS = 24;
const HOUR = 1000 * 60 * 60;

export function recentBookingCount(bookings, now) {
  const from = now - RECENT_WINDOW_HOURS * HOUR;
  return bookings.filter((b) => b.createdAt >= from).length;
}

export function recentCancelCount(bookings, now) {
  const from = now - RECENT_WINDOW_HOURS * HOUR;
  return bookings.filter((b) => b.cancelledAt && b.cancelledAt >= from).length;
}
