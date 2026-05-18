document.addEventListener("DOMContentLoaded", function () {
    const openButtons = document.querySelectorAll("[data-open-window]");
    const windows = document.querySelectorAll(".win98-window");

    openButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const windowId = button.dataset.openWindow;
            const windowElement = document.getElementById(windowId);

            if (!windowElement) return;

            openWindow(windowElement);
        });
    });

    windows.forEach(function (windowElement) {
        makeWindowDraggable(windowElement);

        windowElement.addEventListener("pointerdown", function () {
            bringToFront(windowElement);
        });

        const closeButton = windowElement.querySelector("[data-close-window]");

        if (closeButton) {
            closeButton.addEventListener("click", function () {
                closeWindow(windowElement);
            });
        }
    });
});

let highestZIndex = 20;

function openWindow(windowElement) {
    windowElement.classList.add("is-open");
    bringToFront(windowElement);
}

function closeWindow(windowElement) {
    windowElement.classList.remove("is-open");
}

function bringToFront(windowElement) {
    highestZIndex++;
    windowElement.style.zIndex = highestZIndex;
}

function makeWindowDraggable(windowElement) {
    const titlebar = windowElement.querySelector(".drag-handle");

    if (!titlebar) return;

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    titlebar.addEventListener("pointerdown", function (event) {
        if (event.target.closest(".window-buttons")) return;

        isDragging = true;
        bringToFront(windowElement);

        offsetX = event.clientX - windowElement.offsetLeft;
        offsetY = event.clientY - windowElement.offsetTop;

        titlebar.setPointerCapture(event.pointerId);
        document.body.style.userSelect = "none";
    });

    titlebar.addEventListener("pointermove", function (event) {
        if (!isDragging) return;

        let newLeft = event.clientX - offsetX;
        let newTop = event.clientY - offsetY;

        const maxLeft = window.innerWidth - windowElement.offsetWidth;
        const maxTop = window.innerHeight - windowElement.offsetHeight - 42;

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(0, Math.min(newTop, maxTop));

        windowElement.style.left = newLeft + "px";
        windowElement.style.top = newTop + "px";
    });

    titlebar.addEventListener("pointerup", function (event) {
        isDragging = false;
        document.body.style.userSelect = "auto";

        try {
            titlebar.releasePointerCapture(event.pointerId);
        } catch (error) {
            return;
        }
    });

    titlebar.addEventListener("pointercancel", function () {
        isDragging = false;
        document.body.style.userSelect = "auto";
    });
}
