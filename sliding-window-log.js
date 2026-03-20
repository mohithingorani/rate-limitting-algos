class SlidingWindowLogLimitter{
    constructor(){
        this.limit = 3;
        this.timestamps = [];
        this.windowSize = 60000;
    }
    allowRequests() {
        const now = Date.now();
        while(this.timestamps.length > 0 && now-this.timestamps[0] >= this.windowSize ){
            this.timestamps.shift();
        }
        if(this.timestamps.length < this.limit){
            this.timestamps.push(Date.now());
            console.log("accepted");
        }
        else {
            console.log("rejected");
        }

    }
}