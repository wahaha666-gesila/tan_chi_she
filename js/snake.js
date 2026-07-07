import { CONFIG } from './config.js';

export class Snake {
    /**
     * @param {Array<[number, number]>} initialBody - 蛇身坐标数组，从头部开始
     */
    constructor(initialBody) {
        this.body = initialBody.slice(); // 深拷贝
        this.direction = 'right';
        this.nextDirection = 'right';
    }

    /** 获取蛇头坐标 */
    get head() {
        return this.body[0];
    }

    /** 设置下一个移动方向，禁止原地掉头 */
    setDirection(newDir) {
        const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
        if (this.direction !== opposite[newDir]) {
            this.nextDirection = newDir;
        }
    }

    /** 执行一次移动，返回 { newHead, ate, newBody }，不直接修改自身，由调用方更新 */
    move(shouldGrow) {
        // 应用有效方向
        const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' };
        if (this.nextDirection && opposite[this.nextDirection] !== this.direction) {
            this.direction = this.nextDirection;
        }

        const head = this.head;
        let newHeadX = head[0];
        let newHeadY = head[1];

        switch (this.direction) {
            case 'right': newHeadX++; break;
            case 'left':  newHeadX--; break;
            case 'up':    newHeadY--; break;
            case 'down':  newHeadY++; break;
            default: return null;
        }

        // 构建新蛇
        const newBody = [[newHeadX, newHeadY], ...this.body];
        if (!shouldGrow) {
            newBody.pop(); // 没吃到食物则移除尾部
        }

        return {
            newHead: [newHeadX, newHeadY],
            newBody: newBody,
            direction: this.direction,
        };
    }

    /** 更新蛇身（由外部调用） */
    updateBody(newBody) {
        this.body = newBody;
    }

    /** 碰撞检测：边界或自身（头部不能与后面重复） */
    static checkCollision(head, body) {
        const [x, y] = head;
        const size = CONFIG.BOARD_SIZE;
        if (x < 0 || x >= size || y < 0 || y >= size) return true;
        // 检查是否与身体（除头部自身）重叠，这里body包含头部，所以从索引1开始
        for (let i = 1; i < body.length; i++) {
            if (body[i][0] === x && body[i][1] === y) return true;
        }
        return false;
    }
}