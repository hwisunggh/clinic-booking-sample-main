// 예약 상세 화면
// 병원·진료과·시간을 보여 주고, 아래쪽에 취소 버튼과 안내 문구를 둡니다.

import { canCancel, hoursUntilVisit } from "./cancel.js";
import { t } from "../../i18n/index.js";

export function BookingDetail({ booking, now, onCancel }) {
  const cancelable = canCancel(booking.visitAt, now);
  const hoursLeft = Math.floor(hoursUntilVisit(booking.visitAt, now));

  // 취소 마감까지 남은 시간 안내
  const hoursToDeadline = hoursLeft - 24;
  const deadlineText = cancelable
    ? t("cancel.deadline_left", { hours: hoursToDeadline })
    : t("cancel.blocked");

  return {
    title: booking.hospital,
    rows: [
      { label: "진료과", value: booking.department },
      { label: "진료 일시", value: booking.visitAtText },
    ],
    notice: t("cancel.notice"),
    helper: deadlineText,
    button: {
      label: t("cancel.button"),
      disabled: !cancelable,
      onPress: cancelable ? onCancel : null,
    },
  };
}
