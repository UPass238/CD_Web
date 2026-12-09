/*
 * 立方造梦 · 作品墙灯箱
 * 说明：点击缩略图打开原生 dialog；支持左右切换、方向键、Esc 与点击背景关闭。
 */
(() => {
    const wall = document.querySelector(".photo-wall");
    const dialog = document.querySelector("#lightbox");

    if (!wall || !dialog) {
        return;
    }

    const items = [...wall.querySelectorAll(".photo")];
    const image = dialog.querySelector(".lightbox__image");
    const caption = dialog.querySelector(".lightbox__caption");
    const counter = dialog.querySelector(".lightbox__counter");
    const closeButton = dialog.querySelector(".lightbox__close");
    const prevButton = dialog.querySelector(".lightbox__nav--prev");
    const nextButton = dialog.querySelector(".lightbox__nav--next");
    let current = 0;

    function render(index) {
        current = (index + items.length) % items.length;
        const item = items[current];
        const thumb = item.querySelector("img");

        image.src = item.href;
        image.alt = thumb ? thumb.alt : "";
        caption.textContent = item.dataset.caption || "";
        counter.textContent = `${current + 1} / ${items.length}`;
    }

    function open(index) {
        render(index);

        if (!dialog.open) {
            dialog.showModal();
            document.body.classList.add("is-locked");
        }
    }

    items.forEach((item, index) => {
        item.addEventListener("click", (event) => {
            event.preventDefault();
            open(index);
        });
    });

    closeButton.addEventListener("click", () => dialog.close());
    prevButton.addEventListener("click", () => render(current - 1));
    nextButton.addEventListener("click", () => render(current + 1));

    // 点击图片外的深色区域关闭；点击图片或标题不会触发
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            render(current - 1);
        } else if (event.key === "ArrowRight") {
            render(current + 1);
        }
    });

    dialog.addEventListener("close", () => {
        document.body.classList.remove("is-locked");
    });
})();
