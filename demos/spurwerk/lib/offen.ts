const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
/** Öffnung und Schluss in Minuten seit Mitternacht. Sonntag und Montag bleibt zu. */
const ZEITEN: ([number, number] | null)[] = [null, null, [480, 1110], [480, 1110], [480, 1110], [480, 1110], [540, 960]];
const uhr = (m: number) => `${Math.floor(m / 60)}${m % 60 ? `.${String(m % 60).padStart(2, "0")}` : ""} Uhr`;

/** `tag` 0 bis 6 ab Sonntag, `minute` seit Mitternacht, beides in Schweizer Zeit. */
export function stand(tag: number, minute: number): { offen: boolean; text: string } {
  const heute = ZEITEN[tag];
  if (heute && minute >= heute[0] && minute < heute[1]) return { offen: true, text: `Jetzt offen bis ${uhr(heute[1])}` };
  if (heute && minute < heute[0]) return { offen: false, text: `Heute ab ${uhr(heute[0])} offen` };
  for (let n = 1; ; n++) {
    const t = (tag + n) % 7, z = ZEITEN[t];
    if (z) return { offen: false, text: `Wieder offen ${n === 1 ? "morgen" : `am ${TAGE[t]}`} ab ${uhr(z[0])}` };
  }
}
export function standJetzt(jetzt = new Date()) {
  const teile = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(jetzt);
  const t = (k: string) => teile.find((x) => x.type === k)!.value;
  return stand(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(t("weekday")), +t("hour") * 60 + +t("minute"));
}
