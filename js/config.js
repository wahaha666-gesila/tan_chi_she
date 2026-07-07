// 游戏配置，所有可调参数集中管理
export const CONFIG = {
    BOARD_SIZE: 20,          // 网格 20x20
    CELL_SIZE: 25,           // 500/20
    BASE_INTERVAL: 280,      // 移动间隔（毫秒），相比原来 140 降低约一半速度
    FOOD_MARGIN: 1,          // 食物生成时距离边界的格子数（即不能贴边）
    COLORS: {
        SNAKE_HEAD: '#7bed9f',
        SNAKE_BODY: (index, total) => {
            const ratio = 0.6 + 0.4 * (index / total);
            const g = Math.floor(180 + 60 * (1 - ratio));
            const b = Math.floor(80 + 60 * (1 - ratio));
            return `rgb(50, ${g}, ${b})`;
        },
        FOOD: '#ff3b3b',
        FOOD_HIGHLIGHT: '#ff8888',
        GRID: '#1a2744',
        BACKGROUND: '#0a0a1a',
    }
};