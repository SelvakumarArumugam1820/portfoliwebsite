import { motion, useReducedMotion } from 'framer-motion';
import { revealUp, stagger, inViewOnce } from '../../animations/framerConfig';

/**
 * Scroll-triggered reveal. Use `group` to stagger direct <Reveal.Item> children.
 */
const Reveal = ({ as = 'div', group = false, staggerBy = 0.08, delay = 0, className, children, ...rest }) => {
    const Tag = motion[as];
    // Reduced motion: render the final state immediately instead of waiting for scroll.
    const reduce = useReducedMotion();
    const variants = group
        ? stagger(staggerBy, delay)
        : delay
            ? { ...revealUp, show: { ...revealUp.show, transition: { ...revealUp.show.transition, delay } } }
            : revealUp;
    return (
        <Tag
            className={className}
            variants={variants}
            initial={reduce ? "show" : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={inViewOnce}
            {...rest}
        >
            {children}
        </Tag>
    );
};

const Item = ({ as = 'div', className, children, ...rest }) => {
    const Tag = motion[as];
    return (
        <Tag className={className} variants={revealUp} {...rest}>
            {children}
        </Tag>
    );
};

Reveal.Item = Item;

export default Reveal;
