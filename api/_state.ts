let health = 100;

let decayStarted = false;

function startDecay() {
    if (decayStarted) return;
    decayStarted = true;
    setInterval(() => {
        if (health > 0) {
            health = Math.max(0, health - 1);
        }
    }, 2000);
}

startDecay();

export function getHealth(): number {
    return health;
}

export function setHealth(value: number): void {
    health = value;
}

export function isDown(): boolean {
    return health <= 0;
}
