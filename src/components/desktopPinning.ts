const storageKey = "devil-line.menu-position";
const columns = ["left", "center", "right"];

export function enableDesktopPinning(container: HTMLElement) {
    const menu = container.querySelector("nav");
    if (!menu) return;

    const restore = () => {
        try {
            const pin = localStorage.getItem(storageKey);
            if (pin && /^(top|bottom)-(left|center|right)$/.test(pin)) {
                container.dataset.pin = pin;
            }
        } catch {
            // Dragging still works when browser storage is disabled.
        }
    };
    restore();
    window.addEventListener("pageshow", restore);

    const pinMenu = (pin: string) => {
        const from = menu.getBoundingClientRect();
        menu.style.removeProperty("transform");
        container.dataset.pin = pin;
        const to = menu.getBoundingClientRect();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            menu.animate([
                { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` },
                { transform: "none" },
            ], { duration: 220, easing: "ease-out" });
        }
        try {
            localStorage.setItem(storageKey, pin);
        } catch {
            // The chosen position applies to this page only.
        }
    };

    let suppressClick = false;
    menu.addEventListener("click", event => {
        if (suppressClick && event.detail !== 0) event.preventDefault();
    }, true);

    menu.addEventListener("pointerdown", event => {
        if (!event.isPrimary || event.button !== 0) return;
        // Moving the bar can expose a draggable photo under the original press.
        if (event.pointerType === "mouse") event.preventDefault();
        suppressClick = false;
        // Capture on the link so a normal click still reaches its destination.
        const target = (event.target as Element).closest("a") ?? menu;
        target.setPointerCapture(event.pointerId);
        const bounds = container.getBoundingClientRect();
        const start = menu.getBoundingClientRect();
        const maxX = bounds.width - start.width;
        const maxY = bounds.height - start.height;
        let x = start.left - bounds.left;
        let y = start.top - bounds.top;

        const move = (pointer: PointerEvent) => {
            if (pointer.pointerId !== event.pointerId) return;
            const dx = pointer.clientX - event.clientX;
            const dy = pointer.clientY - event.clientY;
            if (!suppressClick && Math.hypot(dx, dy) < 6) return;
            suppressClick = true;
            menu.dataset.moving = "";
            x = Math.max(0, Math.min(maxX, start.left - bounds.left + dx));
            y = Math.max(0, Math.min(maxY, start.top - bounds.top + dy));
            menu.style.transform = `translate(${x + bounds.left - start.left}px, ${y + bounds.top - start.top}px)`;
        };

        const finish = (pointer: PointerEvent) => {
            if (pointer.pointerId !== event.pointerId) return;
            menu.removeEventListener("pointermove", move);
            menu.removeEventListener("pointerup", finish);
            menu.removeEventListener("lostpointercapture", finish);
            delete menu.dataset.moving;
            if (suppressClick && pointer.type === "pointerup") {
                const row = y < maxY / 2 ? "top" : "bottom";
                const column = columns[Math.round(2 * x / maxX)];
                pinMenu(`${row}-${column}`);
            } else {
                menu.style.removeProperty("transform");
            }
        };
        menu.addEventListener("pointermove", move);
        menu.addEventListener("pointerup", finish);
        menu.addEventListener("lostpointercapture", finish);
    });
}
