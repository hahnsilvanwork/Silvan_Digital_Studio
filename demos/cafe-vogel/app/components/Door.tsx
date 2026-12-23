"use client";
import { useStatus } from "./useStatus";

export default function Door() {
  const status = useStatus();
  return (
    <p className="door" role="status" data-open={status?.open}>
      {status ? <><strong>{status.title}.</strong> {status.hint}</> : <><strong>Täglich geöffnet.</strong> Montag bis Freitag ab 07:00 Uhr.</>}
    </p>
  );
}
