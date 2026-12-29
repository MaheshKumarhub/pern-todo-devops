# PERN Todo App — AWS DevOps Project

A full-stack Todo application built using PostgreSQL, Express.js, React.js and Node.js, deployed on AWS with Docker, GitHub Actions CI/CD, and CloudWatch monitoring.

This project demonstrates practical DevOps implementation, including containerization, AWS infrastructure, automated deployments, and application monitoring.

## Architecture

```text
                   Developer
                       |
                       v
                  GitHub Repo
                       |
                       v
                GitHub Actions
                       |
              +--------+--------+
              |                 |
         Build Images      AWS OIDC Auth
              |                 |
              v                 v
          Docker Hub       AWS Systems Manager
                                |
                                v
                         EC2 Instance
                                |
                         Docker Compose
                          /          \
                         v            v
                    Frontend       Backend
                      Nginx        Node.js
                         \            /
                          \          /
                              RDS
                           PostgreSQL

              Application Load Balancer
                         |
                         v
                       EC2 App

              CloudWatch Monitoring
                Metrics and Logs
```

## Technology Stack

### Application
- React.js
- Node.js
- Express.js
- PostgreSQL

### Containerization
- Docker
- Docker Compose
- Nginx

### CI/CD
- GitHub Actions
- Docker Hub
- AWS IAM OIDC
- AWS Systems Manager (SSM)

### AWS Infrastructure
- Amazon VPC
- Public and private subnets
- Internet Gateway
- Security Groups
- Amazon EC2
- Amazon RDS for PostgreSQL
- Application Load Balancer

### Monitoring
- Amazon CloudWatch
- CloudWatch Agent
- CloudWatch Logs
- CloudWatch CPU alarm
- CloudWatch Logs Insights

## AWS Infrastructure

The project uses a custom VPC with CIDR `10.0.0.0/16`.

- Two public subnets across two Availability Zones.
- Two private subnets across two Availability Zones.
- Internet Gateway for public subnet connectivity.
- EC2 instance deployed in a public subnet.
- RDS PostgreSQL deployed in private subnets.
- Security groups restrict application and database access.
- Application Load Balancer distributes incoming HTTP traffic to EC2.

## Docker

The application is containerized using separate frontend and backend Docker images.

Docker Compose is used for local development with PostgreSQL, frontend and backend services.

Production deployment uses a separate Docker Compose configuration and connects the backend to Amazon RDS.

## CI/CD Pipeline

GitHub Actions automates the deployment process whenever code is pushed to the `main` branch.

Pipeline steps:

1. Checkout source code.
2. Build backend Docker image.
3. Build frontend Docker image.
4. Push images to Docker Hub.
5. Authenticate to AWS using IAM OIDC.
6. Send deployment commands through AWS Systems Manager.
7. Pull updated images on EC2.
8. Restart application containers.
9. Remove unused Docker images.

No long-lived AWS access keys are stored in GitHub repository secrets.

## Monitoring and Logging

Amazon CloudWatch is configured to monitor the EC2 instance and application logs.

- EC2 CPU utilization monitoring.
- High CPU alarm with an 80% threshold.
- CloudWatch Agent installed on EC2.
- Docker container logs forwarded to CloudWatch Logs.
- Seven-day log retention.
- Logs Insights queries for HTTP status analysis and error investigation.

## Security

- IAM roles and least-privilege deployment permissions.
- GitHub Actions authentication using OIDC.
- AWS Systems Manager instead of SSH access.
- RDS is not publicly accessible.
- Database access restricted through security groups.
- RDS SSL certificate verification enabled.
- Production environment variables stored separately from source code.

## Repository Structure

```text
pern-todo-devops/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── docker-publish.yml
├── pern-todo-app/
│   ├── backend/
│   │   ├── src/
│   │   └── certs/
│   ├── frontend/
│   ├── docker-compose.yml
│   └── docker-compose.prod.yml
└── README.md
```

## Deployment

The application is accessible through the AWS Application Load Balancer DNS endpoint.

Deployment is automated through GitHub Actions, Docker Hub and AWS Systems Manager.

## Learning Outcomes

- Built and containerized a full-stack application.
- Configured AWS networking and security.
- Deployed an application on EC2.
- Connected an application to private Amazon RDS.
- Implemented automated CI/CD with GitHub Actions.
- Configured secure AWS authentication using OIDC.
- Automated EC2 deployments using SSM.
- Implemented CloudWatch monitoring and centralized Docker logging.

## Author

**Mahesh Kumar**

GitHub: https://github.com/MaheshKumarhub

LinkedIn: https://linkedin.com/in/mahesh-kumar-877299209/
