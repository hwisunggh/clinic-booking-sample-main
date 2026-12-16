// 예약 취소 규칙
// 지금 이 예약을 앱에서 취소할 수 있는지 판단합니다.

import { CANCEL_DEADLINE_HOURS } from "../../config/policy.js";

const HOUR = 1000 * 60 * 60;

export function cancellationDeadline(visitAt) {
  return Number(visitAt) - CANCEL_DEADLINE_HOURS * HOUR;
}

// 진료까지 남은 시간(시간 단위)
export function hoursUntilVisit(visitAt, now) {
  return (visitAt - now) / HOUR;
}

// 남은 시간이 취소 가능 시간보다 길면 취소할 수 있습니다.
export function canCancel(visitAt, now) {
  return now < cancellationDeadline(visitAt);
}
