import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** Counts from 0 to `value` once it scrolls into view. Writes to the DOM directly (no re-renders). */
const CountUp = ({ value, suffix = '', duration = 1.6 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const reduce = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        if (!node || !inView) return undefined;
        if (reduce) {
            node.textContent = `${value.toLocaleString('en-IN')}${suffix}`;
            return undefined;
        }
        const controls = animate(0, value, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (v) => {
                node.textContent = `${Math.round(v).toLocaleString('en-IN')}${suffix}`;
            },
        });
        return () => controls.stop();
    }, [inView, reduce, value, suffix, duration]);

    const finalText = `${value.toLocaleString('en-IN')}${suffix}`;
    // Screen readers get the final value; the animated digits are decorative.
    return (
        <>
            <span ref={ref} aria-hidden="true">{reduce ? finalText : `0${suffix}`}</span>
            <span className="visually-hidden">{finalText}</span>
        </>
    );
};

export default CountUp;
