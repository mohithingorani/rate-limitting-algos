class LeakingBucket{
    constructor() {
        this.capacity = 4;
        this.outflowRate = 1;
        this.queue = 0; 
        this.lastOutflow = Date.now();
    }
    outflow(){
        const now = Date.now();
        const elapsedTime = (now-this.lastOutflow)/1000;
        this.queue = Math.max(0,this.queue-elapsedTime*this.outflowRate);
        this.lastOutflow = now;
    }
    request() {
        this.outflow();
        if(this.queue<this.capacity) {
            this.queue+=1;
            console.log("request accepted");
        }
        else {
            console.log("request rejected");
        }
    }
}

const bucket = new LeakingBucket();

setInterval(()=>{
    bucket.request();
},900);