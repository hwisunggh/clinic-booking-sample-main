// 내 예약 목록 화면
// 다가오는 예약을 카드로 보여 주고, 취소할 수 있는 예약에는 배지를 붙입니다.

import { canCancel } from "./cancel.js";
import { t } from "../../i18n/index.js";

export function MyBookings({ bookings, now }) {
  if (bookings.length === 0) {
    return { empty: true, message: t("list.empty") };
  }

  const cards = bookings.map((booking) => {
    const cancelable = canCancel(booking.visitAt, now);
    return {
      id: booking.id,
      title: booking.hospital,
      subtitle: booking.visitAtText,
      badge: cancelable ? t("list.badge_cancelable") : null,
      action: t(cancelable ? "list.cancel_button" : "list.detail"),
    };
  });

  return { empty: false, cards };
}
