"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * EyeTrackingPhoto — hero photo whose pupils follow the cursor.
 *
 * How it works: two pupil discs sit exactly over the real
 * irises (positions measured on the 560x700 cutout, Dec 2026).
 * Corrected 4 Dec 2026: the first measurement (iris bbox) put
 * the centres ~1.1% too low, and the live check showed the
 * discs sitting below the real eyes (double-pupil). Re-measured
 * on a 4x crop of the eye band + point grounding, cross-checked
 * against the first eye-centre points: left 43.5% / 20.8%,
 * right 53.7% / 21.1%.
 * Each disc is the SAME size as the real iris (~9px at the
 * 400px display width) — the first version used a larger 12px
 * disc and the live check showed it reading as cartoon googly
 * eyes. Same-size + dark-on-dark means the union reads as one
 * natural pupil when it shifts. The disc is a radial gradient
 * (dark centre, brown edge) to mimic a real iris instead of a
 * flat black dot. A tiny white catchlight rides inside each
 * disc so the eye stays alive.
 *
 * ZERO DELAY, at Haider's word (4 Dec 2026): the transform is
 * written directly inside the mousemove handler — no rAF loop,
 * no lerp, no CSS transition on the pupils. The assistant
 * launcher's 0.15 lerp is deliberately NOT reused here.
 * Reduced motion: no listener, pupils stay centred (invisible,
 * they cover the real irises). Touch devices: no mousemove, so
 * the pupils stay centred too.
 *
 * 3D FACE (4 Dec 2026, Haider's word — "mera face hi 3D ho,
 * kharab na ho"): the whole photo plane also tilts toward the
 * cursor (max 20deg Y / 10deg X + 10px drift, perspective
 * 800px), written directly in the same mousemove handler —
 * same zero-delay rule. Angles are normalised by half the
 * viewport so the tilt varies smoothly across the whole screen
 * instead of saturating near the photo. 12deg was measurable
 * but invisible (a flat plane only narrows ~2% at 12deg); 20deg
 * is the visible end. The photo itself is NEVER edited: the
 * real pixels stay exactly as they are, only the plane rotates,
 * so the likeness cannot be spoiled. The hover scale stays on
 * the outer wrapper (CSS), the tilt lives on the inner plane
 * (JS) so the two never fight over one transform.
 */
const EYES = [
  { left: "43.5%", top: "20.8%" },
  { left: "53.7%", top: "21.1%" },
] as const;

// Max pupil travel, px at display size. The eye white gives ~7px
// of slack per side; 3.5px keeps the pupil inside the eye.
const MAX_OFFSET = 3.5;

export function EyeTrackingPhoto() {
  const anchors = useRef<Array<HTMLDivElement | null>>([]);
  const pupils = useRef<Array<HTMLDivElement | null>>([]);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const onMove = (e: MouseEvent) => {
      // 3D face tilt: whole photo plane turns toward the cursor.
      // Normalised by HALF the viewport (not a fixed 200px):
      // the first version divided by 200, so the tilt saturated
      // at +/-7deg whenever the cursor was >200px from the photo
      // centre — i.e. almost everywhere on a 1920px screen — and
      // moving the mouse changed nothing visible. The second
      // version (max 12deg) was measurable but not visible: a
      // flat 400px plane at 12deg only narrows ~2% (cos 12deg),
      // so it reads as nothing. Now max 20deg Y / 10deg X with
      // a closer perspective (800px) + 10px drift — ~6% narrower
      // at the extremes plus a visible perspective gradient,
      // clearly noticeable without looking warped. A flat photo
      // can only tilt like a card, never turn like a real head
      // (that needs a 3D model, which risks the likeness) —
      // this is the visible end of what the real photo can do.
      const tilt = tiltRef.current;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const ry = Math.max(
          -20,
          Math.min(20, (dx / (window.innerWidth / 2)) * 20),
        );
        const rx = Math.max(
          -10,
          Math.min(10, (-dy / (window.innerHeight / 2)) * 10),
        );
        const off = Math.min(10, d * 0.008);
        const tx = (dx / d) * off;
        const ty = (dy / d) * off;
        tilt.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
      }
      for (let i = 0; i < anchors.current.length; i++) {
        const anchor = anchors.current[i];
        const pupil = pupils.current[i];
        if (!anchor || !pupil) continue;
        // Anchor rect (not the pupil's): once the pupil moves,
        // its own rect moves too, which would feed back into the
        // next calculation.
        const r = anchor.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const d = Math.hypot(dx, dy) || 1;
        // Full deflection once the cursor is ~175px away, less
        // when it is close to the eye.
        const off = Math.min(MAX_OFFSET, d * 0.02);
        pupil.style.transform = `translate(${((dx / d) * off).toFixed(2)}px, ${((dy / d) * off).toFixed(2)}px)`;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    const pupilsAtMount = pupils.current;
    const tiltAtMount = tiltRef.current;
    return () => {
      window.removeEventListener("mousemove", onMove);
      for (const pupil of pupilsAtMount) {
        if (pupil) pupil.style.transform = "";
      }
      if (tiltAtMount) tiltAtMount.style.transform = "";
    };
  }, []);

  return (
    <div className="photo-shadow relative w-full transition-transform duration-300 hover:scale-[1.02]">
      <div
        ref={tiltRef}
        className="relative aspect-[4/5] w-full will-change-transform"
      >
        <Image
          src="/images/haider-zaman.png"
          alt="Haider Zaman — .NET Backend Developer, Multan, Pakistan"
          width={560}
          height={700}
          priority
          quality={70}
          sizes="(max-width: 768px) 400px, 400px"
          className="h-full w-full object-cover object-top"
        />
        {EYES.map((eye, i) => (
          <div
            key={i}
            aria-hidden="true"
            ref={(el) => {
              anchors.current[i] = el;
            }}
            className="pointer-events-none absolute z-10 aspect-square w-[2.2%]"
            style={{
              left: eye.left,
              top: eye.top,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              ref={(el) => {
                pupils.current[i] = el;
              }}
              className="relative h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, #171310 55%, #4a3423 100%)",
              }}
            >
              <span className="absolute left-[18%] top-[16%] block h-[20%] w-[20%] rounded-full bg-white/90" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
