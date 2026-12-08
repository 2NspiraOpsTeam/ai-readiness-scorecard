"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./readiness-dimensions.module.css";
const experiences = { readiness: {
        eyebrow: "READINESS IS A CONNECTED SYSTEM", title: "Look beneath the surface of AI adoption.", intro: "Explore the foundations before you assess. This illustration is not a score or a prediction of your results.", kind: "signal",
        items: [
            ["Direction", "Start with purpose", "Connect AI opportunities to a real organizational priority rather than a tool in search of a problem.", "#product-overview", "Explore the assessment"],
            ["Foundations", "Consider the whole system", "People, data, technology, governance, and trust all influence what your organization can responsibly put into practice.", "#methodology", "Explore the methodology"],
            ["Action", "Find a considered next step", "Use the assessment to inform priorities and conversations. The result supports planning; it does not replace professional judgment.", "#product-overview", "See what is included"],
        ]
    } };
const subscribeReady = () => () => { };
export default function ReadinessDimensions() {
    const experience = "readiness";
    const data = experiences[experience];
    const [active, setActive] = useState(0);
    const [spread, setSpread] = useState(false);
    const ready = useSyncExternalStore(subscribeReady, () => true, () => false);
    const scene = useRef(null);
    const reset = () => { scene.current?.style.removeProperty("--scene-x"); scene.current?.style.removeProperty("--scene-y"); };
    const move = (event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
            return;
        const rect = event.currentTarget.getBoundingClientRect();
        scene.current?.style.setProperty("--scene-x", `${(event.clientX - rect.left) / rect.width * 8 - 4}deg`);
        scene.current?.style.setProperty("--scene-y", `${4 - (event.clientY - rect.top) / rect.height * 8}deg`);
    };
    return <section className={styles.experience} data-explore-dimensions={experience} data-kind={data.kind} data-active={active} data-spread={spread} aria-labelledby={`${experience}-dimensions-title`}>
    <div className={styles.heading}><p className={styles.eyebrow}>{data.eyebrow}</p><h2 id={`${experience}-dimensions-title`}>{data.title}</h2><p>{data.intro}</p></div>
    <div className={styles.body}>
      <div className={styles.visual} onPointerMove={move} onPointerLeave={reset}>
        <div className={styles.grid} aria-hidden="true"/>
        <div className={styles.scene} ref={scene} aria-hidden="true">
          <div className={styles.orbit}/><div className={styles.orbitTwo}/>
          <div className={styles.core}><span>2N</span><small>{experience === "strength" ? "YOUR POTENTIAL" : "POSSIBILITY"}</small></div>
          {data.items.map((item, i) => <div key={item[0]} className={styles.plane} data-plane={i} data-selected={active === i}>
            <span className={styles.index}>0{i + 1} <span>↗</span></span><strong>{item[0]}</strong><span className={styles.miniLines}><i /><i /><i /></span><span className={styles.planeFooter}>{item[1]}</span>
          </div>)}
          <span className={styles.axis}>PERSPECTIVE / POSSIBILITY / PROGRESS</span>
        </div>
        <div className={styles.visualFooter}><span>Explore a different perspective</span><button hidden={!ready} type="button" aria-pressed={spread} onClick={() => setSpread(value => !value)}>{spread ? "Layer the view" : "Expand the view"}<span aria-hidden="true"> ◇</span></button></div>
      </div>
      <div className={styles.explorers}>
        <p className={styles.instruction}>Choose a perspective to explore</p>
        {data.items.map((item, i) => <details key={item[0]} className={styles.detail} onToggle={event => { if (event.currentTarget.open)
            setActive(i); }}>
          <summary><span className={styles.number}>0{i + 1}</span><span><small>{item[0]}</small><strong>{item[1]}</strong></span><span className={styles.plus} aria-hidden="true">+</span></summary>
          <div className={styles.detailBody}><p>{item[2]}</p><a href={item[3]}>{item[4]} <span aria-hidden="true">↗</span></a></div>
        </details>)}
      </div>
    </div>
  </section>;
}
