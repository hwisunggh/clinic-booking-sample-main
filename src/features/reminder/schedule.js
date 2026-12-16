// 진료 리마인드 알림
// 진료 전날 같은 시각에 문자를 한 번 보냅니다. 문자 내용은 templates/sms/reminder.txt 를 씁니다.

const REMINDER_BEFORE_HOURS = 24;
const HOUR = 1000 * 60 * 60;

export function reminderSendAt(visitAt) {
  return visitAt - REMINDER_BEFORE_HOURS * HOUR;
}

export function reminderTemplate() {
  return "templates/sms/reminder.txt";
}
