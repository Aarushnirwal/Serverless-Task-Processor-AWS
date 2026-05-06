# Serverless Event-Driven Task Processor

A high-performance, decoupled backend system built on **AWS** to handle asynchronous workloads.

## 🛠️ System Architecture

1. **API Gateway**: Receives HTTP requests from users.
2. **Amazon SQS**: Acts as a message buffer to handle burst traffic and prevent system overload.
3. **AWS Lambda**: A serverless function that consumes messages from the queue and processes data.
4. **CloudWatch**: Provides real-time logs and monitoring of the system.

## 🚀 Key Achievements
- **Decoupled Architecture**: Used SQS to ensure the frontend doesn't wait for backend processing (Asynchronous).
- **Infinite Scalability**: The system scales automatically based on the volume of incoming messages.
- **Error Resilience**: Messages are retained in the queue if the processor fails, ensuring zero data loss.

## 📈 Monitoring Evidence
As seen in the CloudWatch logs, the system successfully processes incoming SQS records with minimal latency (~2ms).
