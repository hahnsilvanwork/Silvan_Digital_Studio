"use client";

import { useState } from "react";
import Link from "next/link";
import { services, allServices, isColour, requestHref } from "@/content/services";
import { lights, tones, type LightId, type ToneId } from "@/lib/hair-light";
import HairLight from "./HairLight";

export default function Hero() {
  const [service, setService] = useState("");
  const [tone, setTone] = useState<ToneId>("kupfer");
  const [toneChosen, setToneChosen] = useState(false);
  const [light, setLight] = useState<LightId>("tageslicht");
  const selected = allServices.find(({ id }) => id === service);
  const withTone = toneChosen && (!service || isColour(service));

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Schnitt und Farbe bei Tageslicht</h1>
        <p className="lead">Bei uns beurteilen Sie Ihre neue Farbe am Fenster. So sieht sie draussen aus wie im Spiegel.</p>
        <div className="quick">
          <label htmlFor="quick-service">Was dürfen wir für Sie tun?</label>
          <select id="quick-service" value={service} onChange={event => setService(event.target.value)}>
            <option value="">Bitte beraten Sie mich</option>
            {services.map(({ category, items }) => (
              <optgroup key={category} label={category}>
                {items.map(({ id, name, price }) => <option key={id} value={id}>{name}, {price}</option>)}
              </optgroup>
            ))}
          </select>
          <Link prefetch={false} className="button" href={requestHref(service, withTone ? tone : "")}>Termin anfragen</Link>
        </div>
        <p className="quick-note" aria-live="polite">
          {selected ? `${selected.name} dauert ${selected.duration.replace("min", "Minuten")}.` : "Wir besprechen zuerst, was zu Ihnen passt."}
          {withTone ? ` Wunschton: ${tones.find(({ id }) => id === tone)!.name}.` : ""}
        </p>
      </div>
      <div className="hero-hair">
        <HairLight tone={tone} light={light} />
        <div className="probe">
          <fieldset>
            <legend>Farbton</legend>
            <div className="probe-options">
              {tones.map(({ id, name, swatch }) => (
                <label key={id}>
                  <input type="radio" name="probe-ton" value={id} checked={tone === id} onChange={() => { setTone(id); setToneChosen(true); }} />
                  <span><i style={{ background: swatch }} />{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Licht</legend>
            <div className="probe-options">
              {lights.map(({ id, name }) => (
                <label key={id}>
                  <input type="radio" name="probe-licht" value={id} checked={light === id} onChange={() => setLight(id)} />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
