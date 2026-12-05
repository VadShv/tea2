window.addEventListener("reactHydrated", () => {

    /* -- speakers -- */

    const parxSpeak1 = document.querySelector("#speakers__parallax .parallax:nth-child(1)");
    const parxSpeak2 = document.querySelector("#speakers__parallax .parallax:nth-child(2)");
    const parxSpeak3 = document.querySelector("#speakers__parallax .parallax:nth-child(3)");

    /* -- program -- */

    const parxProgram1 = document.querySelector("#program__parallax .parallax:nth-child(1)");
    const parxProgram11 = document.querySelector("#program__parallax-1 .parallax:nth-child(1)");
    const parxProgram12 = document.querySelector("#program__parallax-2 .parallax:nth-child(1)");
    const parxProgram13 = document.querySelector("#program__parallax-3 .parallax:nth-child(1)");
    const parxProgram21 = document.querySelector("#program__parallax-4 .parallax:nth-child(1)");
    const parxProgram22 = document.querySelector("#program__parallax-4 .parallax:nth-child(2)");
    const parxProgram23 = document.querySelector("#program__parallax-4-1 .parallax:nth-child(1)");
    const parxProgram24 = document.querySelector("#program__parallax-4-2 .parallax:nth-child(1)");
    const parxProgram31 = document.querySelector("#program__parallax-5 .parallax:nth-child(1)");
    const parxProgram32 = document.querySelector("#program__parallax-5 .parallax:nth-child(2)");
    const parxProgram33 = document.querySelector("#program__parallax-5-1 .parallax:nth-child(1)");
    const parxProgram41 = document.querySelector("#program__parallax-6 .parallax:nth-child(1)");
    const parxProgram42 = document.querySelector("#program__parallax-6 .parallax:nth-child(2)");
    const parxProgram43 = document.querySelector("#program__parallax-6-1 .parallax:nth-child(1)");
    const parxProgram44 = document.querySelector("#program__parallax-6-2 .parallax:nth-child(1)");

    /* -- offline -- */

    const parxOff1 = document.querySelector("#offline__parallax .parallax:nth-child(1)");

    /* -- qa -- */

    const parxQa1 = document.querySelector("#qa__parallax .parallax:nth-child(1)");
    const parxQa2 = document.querySelector("#qa__parallax .parallax:nth-child(2)");

    /* -- matchMedia -- */

    const mm = gsap.matchMedia();

    /* ── mobile: scroll parallax ── */

    mm.add("(max-width: 767px)", () => {

        createParallax(parxSpeak1,      { strength: 50 });
        createParallax(parxSpeak2,      { strength: 50 });
        createParallax(parxSpeak3,      { strength: 50 });
        createParallax(parxProgram1,    { strength: 50 });
        createParallax(parxProgram11,   { strength: 50 });
        createParallax(parxProgram12,   { strength: 50 });
        createParallax(parxProgram13,   { strength: 50 });
        createParallax(parxProgram21,   { strength: 50 });
        createParallax(parxProgram22,   { strength: 50 });
        createParallax(parxProgram23,   { strength: 50 });
        createParallax(parxProgram24,   { strength: 50 });
        createParallax(parxProgram31,   { strength: 50 });
        createParallax(parxProgram32,   { strength: 50 });
        createParallax(parxProgram33,   { strength: 50 });
        createParallax(parxProgram41,   { strength: 50 });
        createParallax(parxProgram42,   { strength: 50 });
        createParallax(parxProgram43,   { strength: 50 });
        createParallax(parxProgram44,   { strength: 50 });
        createParallax(parxOff1,        { strength: 50 });
        createParallax(parxQa1,         { strength: 50 });
        createParallax(parxQa2,         { strength: 50 });

    });

    /* ── desktop: mousemove parallax + wiggle ── */

    mm.add("(min-width: 768px)", () => {

        const wiggleTweens = createMouseParallax([
            { element: parxSpeak1,      depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxSpeak2,      depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxSpeak3,      depth: 20, wiggle: { x: 2, y: 4, duration: 3.7 } },
            { element: parxProgram1,    depth: 20, wiggle: { x: 2, y: 4, duration: 3.7 } },
            { element: parxProgram11,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram12,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxProgram13,   depth: 15, wiggle: { x: 1, y: 3, duration: 3.5 } },
            { element: parxProgram21,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram22,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxProgram23,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram24,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxProgram31,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram32,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxProgram33,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram41,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram42,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxProgram43,   depth: 25, wiggle: { x: 4, y: 3, duration: 3.2 } },
            { element: parxProgram44,   depth: 15, wiggle: { x: 3, y: 2, duration: 4.1 } },
            { element: parxOff1,        depth: 15, wiggle: { x: 3, y: 2, duration: 4.5 } },
            { element: parxQa1,         depth: 15, wiggle: { x: 3, y: 2, duration: 4.5 } },
            { element: parxQa2,         depth: 15, wiggle: { x: 2, y: 3, duration: 3.9 } },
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
