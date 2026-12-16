import { BookingDetail } from "./features/booking/BookingDetail.js";
import { canCancel, cancellationDeadline } from "./features/booking/cancel.js";
import { t } from "./i18n/index.js";

const select = document.querySelector("#scenario");
const action = document.querySelector("#action");
const modal = document.querySelector("dialog");
const confirmButton = document.querySelector("#confirm");
const visitAt = Date.parse("2026-12-23T15:00:00+09:00");
const deadline = cancellationDeadline(visitAt);
const offsets = { before: -3600000, soon: -60000, closed: 0, after: 60000, missing: 60000 };
let clockOffset;
let timer;
let cancelled;
const now = () => Date.now() + clockOffset;

function showDialog(title, message, cancelRequest) {
  document.querySelector("#question").textContent = title;
  document.querySelector("#message").textContent = message;
  confirmButton.hidden = !cancelRequest;
  confirmButton.textContent = t("cancel.confirm_yes");
  modal.showModal();
}

function render() {
  clearTimeout(timer);
  const current = now();
  const open = canCancel(visitAt, current);
  const detail = BookingDetail({
    booking: { visitAt, phone: select.value === "missing" ? null : "02-0000-0000" },
    now: current,
    onCancel: () => showDialog(t("cancel.confirm_title"), "한빛의원 · 12월 23일 오후 3시", true),
    onCall: phone => showDialog("한빛의원", phone + " · 실습용 번호로 실제 전화는 연결되지 않습니다.", false),
  });
  document.querySelector("#status").textContent = cancelled ? "취소 완료" : "예약 확정";
  document.querySelector("#info").classList.toggle("open", open && !cancelled);
  document.querySelector("#notice").textContent = cancelled ? t("cancel.done") : detail.notice;
  document.querySelector("#helper").textContent = cancelled ? "" : detail.helper.replace(". 이후", ".\n이후");
  action.hidden = cancelled || detail.button.disabled;
  action.textContent = detail.button.label;
  action.onclick = detail.button.onPress;
  if (open && !cancelled) timer = setTimeout(render, deadline - current);
  if (!open && modal.open && !confirmButton.hidden) modal.close();
}

function reset() {
  cancelled = false;
  clockOffset = deadline + offsets[select.value] - Date.now();
  render();
}

confirmButton.onclick = () => {
  cancelled = canCancel(visitAt, now());
  modal.close();
  render();
};
document.querySelector("#back").onclick = () => modal.close();
select.onchange = reset;
document.addEventListener("visibilitychange", render);
reset();
