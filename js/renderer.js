import { CONFIG } from './config.js';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.size = CONFIG.BOARD_SIZE;
        this.cellSize = CONFIG.CELL_SIZE;
        this.colors = CONFIG.COLORS;
    }

    /** 主绘制方法，传入游戏状态 */
    draw(gameState) {
        const ctx = this.ctx;
        const { snake, food, score, status } = gameState;

        // 清空
        ctx.clearRect(0, 0, 500, 500);

        // 绘制网格
        ctx.strokeStyle = this.colors.GRID;
        ctx.lineWidth = 0.6;
        for (let i = 0; i <= this.size; i++) {
            ctx.beginPath();
            ctx.moveTo(i * this.cellSize, 0);
            ctx.lineTo(i * this.cellSize, 500);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * this.cellSize);
            ctx.lineTo(500, i * this.cellSize);
            ctx.stroke();
        }

        // 绘制食物
        const fx = food.pos.x * this.cellSize + this.cellSize / 2;
        const fy = food.pos.y * this.cellSize + this.cellSize / 2;
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 12;
        ctx.fillStyle = this.colors.FOOD;
        ctx.beginPath();
        ctx.arc(fx, fy, this.cellSize * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = this.colors.FOOD_HIGHLIGHT;
        ctx.beginPath();
        ctx.arc(fx - 3, fy - 4, 4, 0, Math.PI * 2);
        ctx.fill();

        // 绘制蛇
        const body = snake.body;
        for (let i = 0; i < body.length; i++) {
            const [x, y] = body[i];
            const cx = x * this.cellSize;
            const cy = y * this.cellSize;
            const isHead = (i === 0);
            const color = isHead ? this.colors.SNAKE_HEAD : this.colors.SNAKE_BODY(i, body.length);
            ctx.shadowColor = isHead ? '#7bed9f' : 'transparent';
            ctx.shadowBlur = isHead ? 16 : 0;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.roundRect(cx + 1.5, cy + 1.5, this.cellSize - 3, this.cellSize - 3, 4);
            ctx.fill();

            // 头部眼睛
            if (isHead) {
                ctx.shadowBlur = 0;
                ctx.fillStyle = '#ffffff';
                const dir = snake.direction;
                let ex1, ey1, ex2, ey2;
                const off = 5;
                const eyeSize = 4;
                switch (dir) {
                    case 'right': ex1 = cx + 14; ey1 = cy + 5; ex2 = cx + 14; ey2 = cy + 16; break;
                    case 'left':  ex1 = cx + 6;  ey1 = cy + 5; ex2 = cx + 6;  ey2 = cy + 16; break;
                    case 'up':    ex1 = cx + 5;  ey1 = cy + 6; ex2 = cx + 16; ey2 = cy + 6;  break;
                    case 'down':  ex1 = cx + 5;  ey1 = cy + 14; ex2 = cx + 16; ey2 = cy + 14; break;
                    default:      ex1 = cx + 14; ey1 = cy + 5; ex2 = cx + 14; ey2 = cy + 16;
                }
                ctx.beginPath();
                ctx.arc(ex1, ey1, eyeSize, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(ex2, ey2, eyeSize, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#1a1a2e';
                const dx = (dir === 'right' ? 1.5 : dir === 'left' ? -1.5 : 0);
                const dy = (dir === 'down' ? 1.5 : dir === 'up' ? -1.5 : 0);
                ctx.beginPath();
                ctx.arc(ex1 + dx, ey1 + dy, 1.8, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(ex2 + dx, ey2 + dy, 1.8, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // 覆盖层（暂停 / 游戏结束）
        if (status === 'paused') {
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(0, 0, 500, 500);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 40px "Segoe UI", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('⏸ 暂停', 250, 250);
        } else if (status === 'gameover') {
            ctx.fillStyle = 'rgba(0,0,0,0.55)';
            ctx.fillRect(0, 0, 500, 500);
            ctx.fillStyle = '#ff6b6b';
            ctx.font = 'bold 44px "Segoe UI", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💀 GAME OVER', 250, 230);
            ctx.fillStyle = '#aab';
            ctx.font = '20px "Segoe UI", sans-serif';
            ctx.fillText('点击「重新开始」', 250, 290);
        }
    }

    /** 更新显示分数（外部调用） */
    updateScore(score) {
        document.getElementById('scoreDisplay').textContent = score;
    }

    /** 更新状态文本 */
    updateStatus(status) {
        const el = document.getElementById('statusDisplay');
        const map = {
            'playing': { text: '▶ 游戏中', cls: 'active' },
            'paused': { text: '⏸ 已暂停', cls: '' },
            'gameover': { text: '💀 游戏结束', cls: 'gameover' },
        };
        const info = map[status] || map['playing'];
        el.textContent = info.text;
        el.className = 'status ' + info.cls;
    }
}