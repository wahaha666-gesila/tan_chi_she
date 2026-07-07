import { GameState } from './gameState.js';
import { Renderer } from './renderer.js';
import { Controller } from './controller.js';
import { CONFIG } from './config.js';

class App {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.renderer = new Renderer(this.canvas);
        this.gameState = new GameState();

        // 初始化控制器
        this.controller = new Controller(
            (dir) => this.handleDirection(dir),
            () => this.togglePause()
        );

        // 绑定重启按钮
        document.getElementById('restartBtn').addEventListener('click', () => this.restart());

        // 启动游戏循环
        this.loopInterval = null;
        this.startLoop();

        // 首次绘制
        this.render();
    }

    /** 处理方向输入 */
    handleDirection(dir) {
        const snake = this.gameState.getSnake();
        if (snake) {
            snake.setDirection(dir);
        }
    }

    /** 暂停/继续切换 */
    togglePause() {
        const status = this.gameState.getStatus();
        if (status === 'gameover') return;
        const newStatus = (status === 'playing') ? 'paused' : 'playing';
        this.gameState.setStatus(newStatus);
        this.renderer.updateStatus(newStatus);
        this.render();
        if (newStatus === 'playing') {
            this.startLoop();
        } else {
            this.stopLoop();
        }
    }

    /** 重启游戏 */
    restart() {
        this.stopLoop();
        this.gameState.reset();
        this.renderer.updateStatus('playing');
        this.renderer.updateScore(0);
        this.render();
        this.startLoop();
    }

    /** 游戏循环 step */
    step() {
        const result = this.gameState.step();
        if (result.moved) {
            this.renderer.updateScore(this.gameState.getScore());
            if (result.gameOver) {
                this.renderer.updateStatus('gameover');
                this.stopLoop();
            }
            this.render();
        }
    }

    /** 启动定时器 */
    startLoop() {
        if (this.loopInterval) return;
        this.loopInterval = setInterval(() => this.step(), CONFIG.BASE_INTERVAL);
    }

    /** 停止定时器 */
    stopLoop() {
        if (this.loopInterval) {
            clearInterval(this.loopInterval);
            this.loopInterval = null;
        }
    }

    /** 渲染当前帧 */
    render() {
        this.renderer.draw(this.gameState);
    }
}

// 启动应用
document.addEventListener('DOMContentLoaded', () => {
    new App();
});