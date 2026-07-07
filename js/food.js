import { CONFIG } from './config.js';

export class Food {
    constructor() {
        this.position = { x: 8, y: 10 };
    }

    /** 在蛇身以外的随机位置生成食物，且不能贴边（边界留空 1 格） */
    generate(snakeBody) {
        const size = CONFIG.BOARD_SIZE;
        const margin = CONFIG.FOOD_MARGIN || 1; // 边界留空格数
        const occupied = new Set(snakeBody.map(seg => `${seg[0]},${seg[1]}`));
        if (occupied.size === size * size) {
            return false; // 全满，胜利
        }

        // 有效范围：从 margin 到 size-1-margin
        const min = margin;
        const max = size - 1 - margin;
        if (min > max) {
            // 极端情况，棋盘太小，但这里 size=20，不会发生
            return false;
        }

        let attempts = 0;
        const maxAttempts = 1000;
        while (attempts < maxAttempts) {
            const fx = Math.floor(Math.random() * (max - min + 1)) + min;
            const fy = Math.floor(Math.random() * (max - min + 1)) + min;
            if (!occupied.has(`${fx},${fy}`)) {
                this.position = { x: fx, y: fy };
                return true;
            }
            attempts++;
        }

        // 极端情况：遍历所有允许的格子
        for (let y = min; y <= max; y++) {
            for (let x = min; x <= max; x++) {
                if (!occupied.has(`${x},${y}`)) {
                    this.position = { x, y };
                    return true;
                }
            }
        }
        return false; // 全满
    }

    /** 获取当前食物坐标 */
    get pos() {
        return this.position;
    }
}