class TokenBucket {
    constructor() {
        this.capacity = 4;
        this.tokens = this.capacity;
        this.lastRefill = Date.now();
        this.rate = 1;
    }

    refill (){
        const currTime = Date.now();
        const timeElapsed = (currTime - this.lastRefill)/1000;
        this.tokens = Math.min(this.tokens+this.rate*(timeElapsed),this.capacity);
        this.lastRefill = Date.now();
    }
    request(){
       this.refill();
       if(this.tokens >=1){
        this.tokens-=1;
        console.log("request accepted");
       } 
       else {
        console.log("request rejected");
       }
    }
}

const bucket = new TokenBucket();

setInterval(()=>{
    bucket.request();
},300);