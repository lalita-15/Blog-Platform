# Blog Platform - Dockerized DevSecOps Application

A containerized full-stack blog application with a focus on **Docker-based deployment, service orchestration, reverse proxy configuration, container security, and vulnerability scanning**.

This project demonstrates practical implementation of DevOps and DevSecOps practices by deploying a multi-container application using Docker Compose and strengthening container security through Trivy scanning and remediation.

---

## 1. Project Overview

Blog Platform is a web-based application that allows users to create blog posts by submitting a title and content through a frontend interface.

The application stores blog data in MongoDB and displays the saved posts on the same page. Nginx acts as a reverse proxy between the frontend and backend services, providing a single entry point for application traffic.

The application is deployed using Docker containers and Docker Compose, making the services easier to configure, manage, and run in a consistent environment.

From a DevOps perspective, the project focuses on:

- Containerizing application components.
- Managing multiple services through Docker Compose.
- Configuring Nginx as a reverse proxy.
- Enabling communication between containers.
- Managing persistent application data.
- Implementing container security best practices.
- Scanning dependencies and Docker configurations using Trivy.
- Identifying and remediating security vulnerabilities.

## 2. Key Features

### Application Features

- Create blog posts using a title and content.
- Store blog data in MongoDB.
- Retrieve and display saved blog posts on the same page.
- REST API-based communication between frontend and backend.

### DevOps Features

- Docker-based application containerization.
- Multi-container orchestration using Docker Compose.
- Nginx reverse proxy configuration.
- Internal Docker networking for service communication.
- Persistent MongoDB storage using Docker volumes.
- Container health checks.
- Centralized service management.

### DevSecOps Features

- Vulnerability scanning using Trivy.
- Dependency vulnerability remediation.
- Dockerfile misconfiguration scanning.
- Non-root container execution.
- Production dependency installation.
- Security validation after remediation.

## 3. System Architecture

The application follows a multi-container architecture in which each component runs as an independent Docker service.

### Architecture Diagram

```mermaid
flowchart TD
    A[User / Browser] -->|HTTP Port 80| B[Nginx Reverse Proxy]
    B -->|Frontend Requests /| C[Frontend Container]
    B -->|API Requests /api| D[Backend Container]
    D -->|Database Connection| E[(MongoDB Container)]
    E --> F[Persistent Docker Volume]
    G[Docker Compose] -.-> B
    G -.-> C
    G -.-> D
    G -.-> E
```

### Request Flow

1. A user accesses the application through a web browser using `http://localhost`.
2. Nginx receives incoming HTTP requests on port 80.
3. Requests to `/` are forwarded to the frontend service.
4. Requests to `/api` are forwarded to the backend service.
5. The backend processes API requests and communicates with MongoDB.
6. MongoDB stores and retrieves blog data.
7. The backend returns the API response, which the frontend uses to update the page.

This architecture separates application responsibilities into independent services and simplifies service management.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Application database |
| Mongoose | MongoDB object modeling |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| Nginx | Reverse proxy and request routing |
| Trivy | Vulnerability and misconfiguration scanning |
| Git & GitHub | Version control and source code management |

## 5. Project Directory Structure

```text
Blog-Platform/
|
|-- backend/
|   |-- Dockerfile
|   |-- app.js
|   |-- package.json
|   |-- package-lock.json
|
|-- frontend/
|   |-- Dockerfile
|   |-- index.html
|
|-- nginx/
|   |-- nginx.conf
|
|-- screenshots/
|
|-- docker-compose.yml
|-- README.md
```

### Directory Responsibilities

| Directory / File | Responsibility |
|---|---|
| `backend/` | Backend application and API logic |
| `frontend/` | User interface and frontend logic |
| `nginx/` | Reverse proxy configuration |
| `screenshots/` | Project and security scan screenshots |
| `docker-compose.yml` | Service orchestration configuration |
| `README.md` | Project documentation |

## 6. Application Components

### Frontend

The frontend provides a form where users can enter a blog title and content.

After submitting the form:

- The frontend sends a POST request to the backend.
- The backend saves the submitted data in MongoDB.
- The frontend retrieves the updated blog list.
- Saved blog titles and content are displayed below the form.

The current implementation displays blog posts on the same page. Individual blog detail pages are not implemented.

### Backend

The backend is developed using Node.js and Express.js.

It handles HTTP requests from the frontend, performs database operations, and returns responses through REST API endpoints.

### MongoDB

MongoDB is used as the application's database.

The backend connects to MongoDB through the internal Docker network using the MongoDB service name.

Database name:

```text
blogdb
```

Connection URI:

```text
mongodb://mongo:27017/blogdb
```

### Nginx

Nginx acts as the reverse proxy and provides a single entry point for incoming application traffic.

It forwards requests to the appropriate internal service based on the request path.

## 7. Nginx Reverse Proxy Configuration

Nginx routes frontend and backend traffic using path-based routing.

Example configuration:

```nginx
events {}

http {
    server {
        listen 80;

        location / {
            proxy_pass http://frontend;
        }

        location /api {
            proxy_pass http://backend:5000;
        }
    }
}
```

## 8. Docker Implementation

Each application component runs in its own container.

### Backend Dockerfile

The backend image uses a Node.js Alpine base image.

Key implementation practices:

- Uses a lightweight base image.
- Installs production dependencies using `npm ci --omit=dev`.
- Copies application files with appropriate ownership.
- Runs the application as a non-root user.
- Includes a Docker health check.
- Exposes the backend application port.

### Frontend Dockerfile

The frontend uses the Nginx unprivileged image.

Security-related configuration includes:

- Unprivileged Nginx base image.
- Explicit non-root user configuration.
- Frontend file deployment into the Nginx web directory.
- Health check for service availability.
- Application listening on port 8080.

### Container Security

Running containers as non-root users reduces the privileges available to processes inside the container.

Health checks allow Docker to monitor whether a container is responding to its configured health-check command.

## 9. Docker Compose Orchestration

Docker Compose manages all application services through a single configuration file.

The project includes the following services:

| Service | Responsibility | Internal Port |
|---|---|---|
| Nginx | Reverse proxy | 80 |
| Frontend | Web interface | 8080 |
| Backend | REST API | 5000 |
| MongoDB | Database | 27017 |

### Key Docker Compose Concepts Used

**Service Management:** Each component is defined as a separate service.

**Internal Networking:** Services communicate using their Compose service names instead of hardcoded container IP addresses.

**Persistent Storage:** MongoDB data is stored using a Docker volume to preserve database files beyond the lifecycle of an individual container.

**Health Checks:** Configured services can report their health status to Docker.

**Port Mapping:** Nginx exposes port 80 to the host, allowing browser access through `http://localhost`.

## 10. DevSecOps Implementation with Trivy

Trivy was used to identify security issues in application dependencies and Docker configurations.

The objective was to introduce security validation into the containerization workflow instead of treating security as a separate final step.

### Initial Security Assessment

The initial scan identified:

- Vulnerabilities in backend Node.js dependencies.
- Missing non-root user configuration in Dockerfiles.
- Missing Docker health check instructions.

These findings were reviewed and remediated.

### Trivy Scan Command

```powershell
trivy fs --scanners vuln,secret,misconfig .
```

This command scans the project filesystem for:

| Scanner | Purpose |
|---|---|
| Vulnerability | Identifies known vulnerabilities in dependencies |
| Secret | Detects potentially exposed credentials and secrets |
| Misconfiguration | Identifies security issues in configuration files |

### Vulnerability Remediation

The following improvements were implemented:

1. Reviewed dependency vulnerabilities in the backend.
2. Updated vulnerable dependencies using npm dependency remediation.
3. Revalidated the dependency tree using `npm audit`.
4. Configured non-root execution in Dockerfiles.
5. Added Docker health check instructions.
6. Executed Trivy scans again to validate the changes.

| Scanned Target | Result |
|---|---|
| `backend/package-lock.json` | 0 vulnerabilities |
| `backend/Dockerfile` | 0 misconfigurations |
| `frontend/Dockerfile` | 0 misconfigurations |

The final scan confirmed that the reported dependency vulnerabilities and Dockerfile misconfigurations had been remediated.

## 11. Skills Demonstrated

This project demonstrates practical exposure to:

- Containerization using Docker.
- Multi-container orchestration using Docker Compose.
- Reverse proxy configuration with Nginx.
- Internal container networking.
- REST API and database integration.
- Persistent data management.
- Docker health checks.
- Non-root container execution.
- Dependency vulnerability remediation.
- Dockerfile security hardening.
- Filesystem security scanning using Trivy.
- Application troubleshooting through container logs.

$files = Get-ChildItem .\screenshots -File -Filter *.png | Sort-Object Name

$markdown = "## Project Screenshots

![Project Screenshot](screenshots/Screenshot%20(2217).png)

![Project Screenshot](screenshots/Screenshot%20(2220).png)

![Project Screenshot](screenshots/Screenshot%20(2233).png)

![Project Screenshot](screenshots/Screenshot%20(2234).png)

![Project Screenshot](screenshots/Screenshot%20(240).png)

![Project Screenshot](screenshots/Screenshot%20(241).png)

![Project Screenshot](screenshots/Screenshot%20(245).png)

![Project Screenshot](screenshots/Screenshot%20(247).png)

![Project Screenshot](screenshots/Screenshot%20(251).png)

![Project Screenshot](screenshots/Screenshot%20(252).png)

![Project Screenshot](screenshots/Screenshot%20(253).png)

![Project Screenshot](screenshots/Screenshot%20(254).png)

![Project Screenshot](screenshots/Screenshot%20(255).png)

![Project Screenshot](screenshots/Screenshot%20(257).png)

![Project Screenshot](screenshots/Screenshot%20(258).png)

![Project Screenshot](screenshots/Screenshot%20(259).png)

![Project Screenshot](screenshots/Screenshot%20(260).png)

![Project Screenshot](screenshots/Screenshot%20(263).png)

![Project Screenshot](screenshots/Screenshot%20(267).png)

![Project Screenshot](screenshots/Screenshot%20(277).png)

## 12. Repository

**GitHub:** https://github.com/lalita-15/Blog-Platform

---

**Project Focus:** Docker | Docker Compose | Nginx | Node.js | MongoDB | DevSecOps | Trivy