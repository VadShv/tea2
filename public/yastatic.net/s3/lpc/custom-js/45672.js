window.addEventListener("reactHydrated", () => {

    /* -- enter -- */

    const parxEnter1 = document.querySelector("#enter__parallax .parallax:nth-child(1)");
    const parxEnter2 = document.querySelector("#enter__parallax .parallax:nth-child(2)");
    const parxEnter3 = document.querySelector("#enter__parallax .parallax:nth-child(3)");

    /* -- experts -- */

    const parxExperts1 = document.querySelector("#experts__parallax .parallax:nth-child(1)");
    const parxExperts2 = document.querySelector("#experts__parallax-1 .parallax:nth-child(1)");
    const parxExperts3 = document.querySelector("#experts__parallax-2 .parallax:nth-child(1)");

    /* -- matchMedia -- */

    const mm = gsap.matchMedia();

    /* ── mobile: scroll parallax ── */

    mm.add("(max-width: 767px)", () => {

        createParallax(parxEnter1,      { strength: 50 });
        createParallax(parxEnter2,      { strength: 50 });
        createParallax(parxEnter3,      { strength: 50 });
        createParallax(parxExperts1,      { strength: 50 });
        createParallax(parxExperts2,      { strength: 50 });
        createParallax(parxExperts3,      { strength: 50 });

    });

    /* ── desktop: mousemove parallax + wiggle ── */

    mm.add("(min-width: 768px)", () => {

        const wiggleTweens = createMouseParallax([
            { element: parxEnter1,      depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxEnter2,      depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxEnter3,      depth: 20, wiggle: { x: 2, y: 4, duration: 3.7 } },
            { element: parxExperts1,      depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxExperts2,      depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxExperts3,      depth: 20, wiggle: { x: 2, y: 4, duration: 3.7 } },
        ]);

        return () => {
            document.removeEventListener("mousemove",  onMouseMove);
            document.removeEventListener("mouseleave", onMouseLeave);

            /* kill wiggle timelines on breakpoint change */
            wiggleTweens.forEach(tl => tl.kill());
        };

    });

});

/* -------- scroll parallax -------- */

function createParallax(element, options = {}) {
    const {
        strength = 50,
        direction = 'up',
        start     = 'top bottom',
        end       = 'bottom top'
    } = options;

    const y = direction === 'up' ? -strength : strength;

    gsap.to(element, {
        y,
        ease: 'power2.out',
        duration: 1,
        scrollTrigger: {
            trigger: element,
            start,
            end,
            scrub: 2
        },
    });
}

/* -------- mousemove parallax -------- */

let onMouseMove  = null;
let onMouseLeave = null;

function createMouseParallax(layers) {

    /* quickTo setters for mouse-driven position */
    const setters = layers.map(({ element }) => ({
        x: gsap.quickTo(element, "xPercent", { duration: 0.8, ease: "power3.out" }),
        y: gsap.quickTo(element, "yPercent", { duration: 0.8, ease: "power3.out" }),
    }));

    /* last known mouse values, combined with wiggle offset */
    const mousePos = layers.map(() => ({ x: 0, y: 0 }));

    /* infinite sine-wave timelines, one per layer */
    const wiggleTweens = layers.map(({ wiggle = {} }, i) => {
        const {
            x:        wiggleX   = 3,
            y:        wiggleY   = 3,
            duration: wiggleDur = 4,
        } = wiggle;

        /* random phase offset so layers don't move in sync */
        const phaseOffset = Math.random() * wiggleDur;

        const tl = gsap.timeline({ repeat: -1 });

        tl.to({ progress: 0 }, {
            progress: 1,
            duration: wiggleDur,
            ease: "none",
            onUpdate() {
                const t = (this.progress() + phaseOffset / wiggleDur) % 1;

                const wx = Math.sin(t * Math.PI * 2) * wiggleX;
                /* different frequency on Y for organic figure-eight motion */
                const wy = Math.cos(t * Math.PI * 2 * 0.7) * wiggleY;

                setters[i].x(mousePos[i].x + wx);
                setters[i].y(mousePos[i].y + wy);
            },
        });

        return tl;
    });

    onMouseMove = (e) => {
        const mx = (e.clientX / window.innerWidth  - 0.5) * 2;
        const my = (e.clientY / window.innerHeight - 0.5) * 2;

        layers.forEach(({ depth }, i) => {
            mousePos[i].x = mx * depth;
            mousePos[i].y = my * depth;
        });
    };

    onMouseLeave = () => {
        layers.forEach((_, i) => {
            mousePos[i].x = 0;
            mousePos[i].y = 0;
        });
    };

    document.addEventListener("mousemove",  onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    /* return timelines so the cleanup can kill them */
    return wiggleTweens;
}
