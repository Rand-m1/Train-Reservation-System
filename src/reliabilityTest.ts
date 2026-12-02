//reliabilityTest.ts
export const runReliabilityTest = () => {
    const totalRequests = 150;
    let successfulRequests = 0;
    let failedRequests = 0;
    const operatingTimeHours=100;
    const repairTimeMin=2
  
    const startTime = Date.now();
    const failureTimes: number[] = [];
    console.log(`Starting Reliability workload Test with ${totalRequests} requests...`);



    for(let i=1; i<=totalRequests; i++) {

      const requestTimeSeconds=((i-1)/totalRequests)*operatingTimeHours*3600; // Time in seconds for the current request
       
      const isSuccessful = Math.random() >=0.02; // Simulate a 10% failure rate
        if(isSuccessful) {
            successfulRequests++;
        } else {
            failedRequests++;
            failureTimes.push(requestTimeSeconds); // Record the time of failure relative to the start
            console.warn(`Request #${i} failed (Simulated Errore)`);
        }
    }
     
    const endTime = Date.now();
    const actualExecutionTime = (endTime - startTime)/1000 ; 

    const totalSimulatedTime = operatingTimeHours * 60 * 60; // Total simulated time in seconds

    const downtime =failedRequests * repairTimeMin *60 ; // Total downtime in seconds
    
    const uptime = totalSimulatedTime - downtime; // Total uptime in seconds

     console.log("---Reliability Test results---");
     console.log(`Total Executed Requests: ${totalRequests}`);
     console.log(`Successful Requests: ${successfulRequests}`);
     console.log(`Failed Request: ${failedRequests}`);
     console.log(`Assumed Operating Time: ${operatingTimeHours} hours`);
     console.log(`Actual Code Execution Time: ${actualExecutionTime} seconds`);
     console.log(` Assumed Repair Time per Failure: ${repairTimeMin} minutes`);
     console.log(`Total Assumed Downtime: ${downtime / 60} minutes`);
     console.log(`Assumed Uptime: ${uptime / 60} minutes`);
     console.log("Failure Timestamps (s):", failureTimes);

     return {
  totalRequests,
  successfulRequests,
  failedRequests,
  operatingTimeHours,
  repairTimeMin,
  actualExecutionTime,
  downtime,
  uptime,
  failureTimes
};
    
   
};