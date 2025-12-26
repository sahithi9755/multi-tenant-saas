\# Multi-Tenant SaaS Platform – Project \& Task Management System



\## Description

This is a production-ready multi-tenant SaaS application that allows multiple organizations (tenants) to manage users, projects, and tasks with complete data isolation, role-based access control, and subscription plan enforcement.



The system is fully dockerized and can be started using a single command.



---



\## Features

\- Multi-tenant architecture with strict data isolation

\- Subdomain-based tenant login

\- JWT-based authentication (24-hour expiry)

\- Role-based access control (Super Admin, Tenant Admin, User)

\- Subscription plans with limits (Free, Pro, Enterprise)

\- User, Project, and Task management

\- Audit logging for critical actions

\- RESTful APIs with consistent response format

\- Dockerized backend, frontend, and database

\- Health check endpoint for system validation



---



\## Technology Stack



\### Backend

\- Node.js v18

\- Express.js

\- PostgreSQL

\- JWT Authentication

\- bcrypt for password hashing



\### Frontend

\- React (minimal setup)

\- Served via Docker



\### DevOps

\- Docker

\- Docker Compose



---



\## Architecture Overview

Client → Frontend → Backend API → PostgreSQL Database



Multi-tenancy is implemented using a shared database and shared schema with `tenant\_id` enforced at the API level.



---



\## Installation \& Setup



\### Prerequisites

\- Docker Desktop

\- Node.js (for local development)



\### Run Application (One Command)

```bash

docker compose up -d

