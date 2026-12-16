// 로그인 유지 설정
// 앱을 쓰지 않고 이 시간이 지나면 다시 로그인해야 합니다.

export const SESSION_TIMEOUT_HOURS = 24;

export function isSessionExpired(lastActiveAt, now) {
  const hours = (now - lastActiveAt) / (1000 * 60 * 60);
  return hours >= SESSION_TIMEOUT_HOURS;
}
