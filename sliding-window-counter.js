class SlidingWindowCounter {
    constructor(limit, windowSizeMs) {
        this.limit = limit;
        this.windowSize = windowSizeMs;
        this.currentWindowStart = Date.now();
        this.currentCount = 0;
        this.previousCount = 0;
    }

    allowRequest() {
        const now = Date.now();
        const elapsed = now - this.currentWindowStart;

        if (elapsed >= this.windowSize) {
            this.previousCount = this.currentCount;
            this.currentCount = 0;
            this.currentWindowStart = now;
        }

        const timeIntoWindow = now - this.currentWindowStart;
        const overlap = (this.windowSize - timeIntoWindow) / this.windowSize;

        const effectiveCount =
            this.currentCount + this.previousCount * overlap;

        if (effectiveCount < this.limit) {
            this.currentCount++;
            console.log("accepted", effectiveCount.toFixed(2));
            return true;
        } else {
            console.log("rejected", effectiveCount.toFixed(2));
            return false;
        }
    }
}