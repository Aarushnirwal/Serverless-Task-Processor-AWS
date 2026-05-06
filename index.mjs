export const handler = async (event) => {
    // SQS se jo messages aate hain wo event.Records mein hote hain
    const recordCount = event.Records ? event.Records.length : 0;
    
    console.log(`Cloud Runtime: Received ${recordCount} messages from SQS queue.`);

    if (recordCount > 0) {
        event.Records.forEach(record => {
            console.log("Processing Message ID:", record.messageId);
            console.log("Message Content:", record.body);
        });
    }

    const response = {
        statusCode: 200,
        body: JSON.stringify({
            status: "Success",
            processedRecords: recordCount,
            message: "Lambda successfully consumed SQS data"
        }),
    };
    
    return response;
};
