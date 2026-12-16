import { canCancel, cancellationDeadline } from "./cancel.js";
import { t } from "../../i18n/index.js";

const koreaTime = { timeZone: "Asia/Seoul" };
const date = new Intl.DateTimeFormat("ko-KR", {
  ...koreaTime, month: "long", day: "numeric", weekday: "short",
});
const time = new Intl.DateTimeFormat("ko-KR", {
  ...koreaTime, hour: "numeric", minute: "2-digit", hour12: true,
});

export function BookingDetail({ booking, now, onCancel, onCall }) {
  const cancelable = canCancel(booking.visitAt, now);
  const deadline = cancellationDeadline(booking.visitAt);
  const phone = booking.phone?.trim();
  const call = phone && onCall ? () => onCall(phone) : null;
  return {
    title: booking.hospital,
    rows: [
      { label: "진료과", value: booking.department },
      { label: "진료 일시", value: booking.visitAtText },
    ],
    notice: t(cancelable ? "cancel.notice" : "cancel.closed"),
    helper: cancelable
      ? t("cancel.deadline", { deadline: date.format(deadline) + " " + time.format(deadline) })
      : t("cancel.blocked"),
    button: {
      label: t(cancelable ? "cancel.button" : "cancel.call"),
      disabled: !cancelable && !call,
      onPress: cancelable ? onCancel : call,
    },
  };
}
