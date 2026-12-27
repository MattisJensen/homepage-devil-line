const storageKey = "devil-line.menu-position";
export const positions = [
    "top-left", "top-center", "top-right",
    "center-left", "center-right",
    "bottom-left", "bottom-center", "bottom-right",
];

export function enableDesktopPinning(container: HTMLElement) {
    const menu = container.querySelector("nav");
    if (!menu) return;

    let gripTimeout: number;
    const hideGrip = () => {
        window.clearTimeout(gripTimeout);
        delete menu.dataset.showGrip;
    };

    const showGrip = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        window.clearTimeout(gripTimeout);
        menu.dataset.showGrip = "";
        if (!(event.target as Element).closest(".drag-grip")) {
            gripTimeout = window.setTimeout(hideGrip, 2000);
        }
    };

    menu.addEventListener("pointerover", showGrip);
    menu.addEventListener("pointermove", showGrip);
    menu.addEventListener("pointerleave", hideGrip);

    const restore = () => {
        try {
            const pin = localStorage.getItem(storageKey);
            if (pin && positions.includes(pin)) {
                container.dataset.pin = pin;
            }
        } catch {
            // Dragging still works when browser storage is disabled.
        }
    };
    restore();
    window.addEventListener("pageshow", restore);

    const targets = container.querySelectorAll<HTMLElement>("[data-target]");

    let animation: Animation | undefined;
    const pinMenu = (pin: string) => {
        const from = menu.getBoundingClientRect();
        menu.style.removeProperty("transform");
        container.dataset.pin = pin;
        const to = menu.getBoundingClientRect();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            // Keep the center aligned when the bar changes orientation.
            const dx = from.left + from.width / 2 - to.left - to.width / 2;
            const dy = from.top + from.height / 2 - to.top - to.height / 2;
            animation = menu.animate([
                { transform: `translate(${dx}px, ${dy}px)` },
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
        animation?.cancel();
        suppressClick = false;
        // Capture on the link so a normal click still reaches its destination.
        const target = (event.target as Element).closest("a") ?? menu;
        target.setPointerCapture(event.pointerId);
        const bounds = container.getBoundingClientRect();
        const start = menu.getBoundingClientRect();
        const points = Array.from(targets, marker => {
            const rect = marker.getBoundingClientRect();
            return {
                marker,
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
            };
        });
        let nearest: HTMLElement | undefined;
        const maxX = bounds.width - start.width;
        const maxY = bounds.height - start.height;

        const move = (pointer: PointerEvent) => {
            if (pointer.pointerId !== event.pointerId) return;
            const dx = pointer.clientX - event.clientX;
            const dy = pointer.clientY - event.clientY;
            if (!suppressClick && Math.hypot(dx, dy) < 6) return;
            suppressClick = true;
            menu.dataset.moving = "";
            let distance = Infinity;
            let closest: HTMLElement | undefined;
            for (const point of points) {
                const current = Math.hypot(pointer.clientX - point.x, pointer.clientY - point.y);
                if (current < distance) {
                    distance = current;
                    closest = point.marker;
                }
            }
            if (closest !== nearest) {
                nearest?.removeAttribute("data-nearest");
                nearest = closest;
                nearest?.setAttribute("data-nearest", "");
            }

            const x = Math.max(0, Math.min(maxX, start.left - bounds.left + dx));
            const y = Math.max(0, Math.min(maxY, start.top - bounds.top + dy));
            menu.style.transform = `translate(${x + bounds.left - start.left}px, ${y + bounds.top - start.top}px)`;
        };

        const finish = (pointer: PointerEvent) => {
            if (pointer.pointerId !== event.pointerId) return;
            menu.removeEventListener("pointermove", move);
            menu.removeEventListener("pointerup", finish);
            menu.removeEventListener("lostpointercapture", finish);
            delete menu.dataset.moving;
            nearest?.removeAttribute("data-nearest");
            const pin = nearest?.dataset.target;
            if (pin && pointer.type === "pointerup") {
                pinMenu(pin);
            } else {
                menu.style.removeProperty("transform");
            }
        };
        menu.addEventListener("pointermove", move);
        menu.addEventListener("pointerup", finish);
        menu.addEventListener("lostpointercapture", finish);
    });
}
