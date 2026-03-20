class FixedWindowCounter{
    constructor() {
        this.windowSize = 60000; // in Ms
        this.counter = 0;
        this.threshold = 5; // requests per window
        this.currentWindowStart = Date.now();
     
    }

    allowRequest() {
        const now = Date.now();
        if(now - this.currentWindowStart >=this.windowSize) {
            this.currentWindowStart = now;
            this.counter = 0;
        }
        if(this.counter < this.threshold) {
            this.counter += 1;
            console.log("request accepted");
        }
        else {
            console.log("request rejected");
        }
    }
}

const limitter = new FixedWindowCounter();
limitter.allowRequest();
limitter.allowRequest();
limitter.allowRequest();
limitter.allowRequest();
limitter.allowRequest();
limitter.allowRequest();