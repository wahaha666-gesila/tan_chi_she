export class Controller {
    /**
     * @param {Function} onDirection  - 方向变更回调，接收 'up'|'down'|'left'|'right'
     * @param {Function} onTogglePause - 暂停/继续回调
     */
    constructor(onDirection, onTogglePause) {
        this.onDirection = onDirection;
        this.onTogglePause = onTogglePause;
        this.bindKeyboard();
        this.bindTouch();
    }

    /** 键盘绑定 */
    bindKeyboard() {
        window.addEventListener('keydown', (e) => {
            const key = e.key;
            // 阻止页面滚动
            const controlKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Space', 'w', 'W', 'A', 'a', 's', 'S', 'd', 'D'];
            if (controlKeys.includes(key) || key.startsWith('Arrow')) {
                e.preventDefault();
            }

            let dir = null;
            if (key === 'ArrowUp' || key === 'w' || key === 'W') dir = 'up';
            else if (key === 'ArrowDown' || key === 's' || key === 'S') dir = 'down';
            else if (key === 'ArrowLeft' || key === 'a' || key === 'A') dir = 'left';
            else if (key === 'ArrowRight' || key === 'd' || key === 'D') dir = 'right';

            if (dir) {
                this.onDirection(dir);
                return;
            }

            if (key === ' ' || key === 'Space') {
                e.preventDefault();
                this.onTogglePause();
            }
        });
    }

    /** 触控按钮绑定 */
    bindTouch() {
        const btns = document.querySelectorAll('.touch-btn');
        btns.forEach(btn => {
            const dir = btn.dataset.dir;
            if (!dir) return;

            const handler = (e) => {
                e.preventDefault();
                this.onDirection(dir);
            };

            btn.addEventListener('touchstart', handler, { passive: false });
            btn.addEventListener('mousedown', handler);
        });
    }
}