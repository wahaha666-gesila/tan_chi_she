import { Snake } from './snake.js';
import { Food } from './food.js';

export class GameState {
    constructor() {
        this.snake = null;
        this.food = null;
        this.score = 0;
        this.status = 'playing'; // 'playing' | 'paused' | 'gameover'
        this.init();
    }

    /** 初始化或重置游戏 */
    init() {
        // 蛇初始长度4，水平放置
        const initialBody = [
            [9, 10],
            [8, 10],
            [7, 10],
            [6, 10]
        ];
        this.snake = new Snake(initialBody);
        this.food = new Food();
        // 生成初始食物（避开蛇）
        this.food.generate(this.snake.body);
        this.score = 0;
        this.status = 'playing';
    }

    /** 获取蛇、食物、分数、状态 */
    getSnake() { return this.snake; }
    getFood() { return this.food; }
    getScore() { return this.score; }
    getStatus() { return this.status; }

    /** 设置状态（暂停/继续） */
    setStatus(newStatus) {
        if (this.status === 'gameover') return;
        this.status = newStatus;
    }

    /** 执行一步移动，返回是否有效移动，以及是否吃到食物、是否游戏结束 */
    step() {
        if (this.status !== 'playing') return { moved: false };

        const snake = this.snake;
        const food = this.food;
        const head = snake.head;
        const willEat = (head[0] === food.pos.x && head[1] === food.pos.y);

        // 尝试移动
        const moveResult = snake.move(willEat);
        if (!moveResult) return { moved: false };

        const { newHead, newBody, direction } = moveResult;

        // 碰撞检测
        if (Snake.checkCollision(newHead, newBody)) {
            this.status = 'gameover';
            return { moved: true, ate: false, gameOver: true };
        }

        // 更新蛇身
        snake.updateBody(newBody);

        // 处理食物
        let ate = false;
        if (willEat) {
            this.score++;
            ate = true;
            const success = food.generate(snake.body);
            if (!success) {
                // 蛇已占满所有格子 → 胜利
                this.status = 'gameover';
                return { moved: true, ate: true, gameOver: true, win: true };
            }
        }

        return { moved: true, ate, gameOver: false };
    }

    /** 重置游戏 */
    reset() {
        this.init();
    }
}