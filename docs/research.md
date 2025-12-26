\# Research Document – Multi-Tenant SaaS Platform



\## Multi-Tenancy Architecture Analysis



\### 1. Shared Database + Shared Schema (tenant\_id column)

In this approach, all tenants share the same database and schema. Each table contains a tenant\_id column to separate data.



\*\*Pros\*\*

\- Simple to implement

\- Low infrastructure cost

\- Easy to scale initially



\*\*Cons\*\*

\- High risk if tenant filtering is missed

\- Requires strict query discipline

\- Security heavily depends on application logic



\### 2. Shared Database + Separate Schema

Each tenant has its own schema inside the same database.



\*\*Pros\*\*

\- Better isolation than shared schema

\- Easier per-tenant backups

\- Reduced risk of accidental data leaks



\*\*Cons\*\*

\- Schema management complexity

\- Harder migrations

\- Limited number of schemas supported



\### 3. Separate Database per Tenant

Each tenant has its own database.



\*\*Pros\*\*

\- Complete isolation

\- Highest security

\- Easy compliance handling



\*\*Cons\*\*

\- Very high cost

\- Hard to scale

\- Operational complexity



\### Chosen Approach

This project uses \*\*Shared Database + Shared Schema with tenant\_id\*\* because it balances scalability, cost, and simplicity while enforcing strict isolation at the API level.



---



\## Technology Stack Justification



\### Backend

Node.js with Express was chosen because it is fast, lightweight, and widely supported. Express allows easy middleware creation for authentication and tenant isolation.



\### Frontend

React was chosen for its component-based architecture, fast rendering, and strong ecosystem.



\### Database

PostgreSQL was selected due to its strong relational support, indexing, constraints, and transaction safety.



\### Authentication

JWT authentication is used for stateless, scalable authentication.



\### Deployment

Docker and Docker Compose were selected for reproducible environments and one-command startup.



---



\## Security Considerations



1\. Tenant isolation enforced using tenant\_id filtering

2\. JWT authentication with expiry

3\. Password hashing using bcrypt

4\. Role-based access control (RBAC)

5\. Input validation and audit logging



