# DevOps Multi-Node Deployment

A complete DevOps project demonstrating containerization and multi-node deployment using Docker, Docker Compose, and GitLab CI/CD.

## 📋 Project Structure
```
devops-monorepo/
├── fe/                         # Frontend (React + Vite)
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   └── main.jsx           # Entry point
│   ├── Dockerfile             # Frontend container image
│   ├── package.json           # Frontend dependencies
│   └── vite.config.js         # Vite configuration
├── be/                         # Backend (Express.js)
│   ├── src/
│   │   └── index.js           # Express server
│   ├── Dockerfile             # Backend container image
│   └── package.json           # Backend dependencies
├── db/                         # Database (PostgreSQL)
│   ├── Dockerfile             # Database container image
│   └── init.sql               # Database initialization script
├── docker-compose.yml          # Multi-container orchestration
├── .gitlab-ci.yml             # CI/CD pipeline configuration
└── README.md                   # This file
```

## 🏗️ Architecture

### Multi-Node Deployment

This application is deployed across **2 independent nodes** for high availability:

**Node 1:**
- IP: 192.168.126.137
- Services: Frontend, Backend, Database
- Access: http://192.168.126.137

**Node 2:**
- IP: 192.168.126.138
- Services: Frontend, Backend, Database
- Access: http://192.168.126.138

### Application Components

1. **Frontend (React + Vite)**
   - Port: 80
   - Displays user data from database
   - Shows current node hostname
   - Built with multi-stage Docker build for optimized image size

2. **Backend (Express.js)**
   - Port: 3000
   - REST API endpoint: `/api/users`
   - Health check: `/health`
   - Connects to PostgreSQL database

3. **Database (PostgreSQL)**
   - Port: 5432
   - Database: `devops_db`
   - Initial data: 3 sample users
   - Persistent volume for data storage

## 🐋 Docker Images

All images are available on Docker Hub:

- `<your-dockerhub-username>/devops-fe:latest` - Frontend
- `<your-dockerhub-username>/devops-be:latest` - Backend
- `<your-dockerhub-username>/devops-db:latest` - Database

## 🚀 Quick Start

### Prerequisites

- Docker (20.10+)
- Docker Compose (2.0+)
- Git

### Local Development

1. **Clone the repository:**
```bash
   git clone <your-repo-url>
   cd devops-monorepo
```

2. **Set environment variable:**
```bash
   export DOCKER_USERNAME=<your-dockerhub-username>
```

3. **Build and run:**
```bash
   docker-compose up --build
```

4. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000/api/users
   - Health check: http://localhost:3000/health

### Building Individual Images
```bash
# Frontend
docker build -t <username>/devops-fe:latest ./fe

# Backend
docker build -t <username>/devops-be:latest ./be

# Database
docker build -t <username>/devops-db:latest ./db
```

### Pushing to Docker Hub
```bash
docker login
docker push <username>/devops-fe:latest
docker push <username>/devops-be:latest
docker push <username>/devops-db:latest
```

## 🔄 CI/CD Pipeline

### GitLab CI/CD Configuration

The pipeline consists of 2 stages:

#### Stage 1: Build
- Builds Docker images for frontend, backend, and database
- Pushes images to Docker Hub
- Triggers on: push to `main` or `master` branch

#### Stage 2: Deploy
- Deploys to Node 1 via SSH
- Deploys to Node 2 via SSH
- Pulls latest images from Docker Hub
- Starts containers using docker-compose

### Required GitLab CI/CD Variables

Set these in GitLab: **Settings → CI/CD → Variables**

| Variable | Description | Example |
|----------|-------------|---------|
| `DOCKER_USERNAME` | Docker Hub username | `johndoe` |
| `DOCKER_PASSWORD` | Docker Hub password/token | `********` |
| `SSH_PRIVATE_KEY` | SSH private key for node access | `-----BEGIN RSA PRIVATE KEY-----...` |
| `SSH_USER` | SSH username | `devops` |
| `NODE1_IP` | Node 1 IP address | `192.168.126.137` |
| `NODE2_IP` | Node 2 IP address | `192.168.126.138` |

### SSH Key Setup

1. **Generate SSH key pair:**
```bash
   ssh-keygen -t rsa -b 4096 -C "gitlab-ci"
```

2. **Copy public key to nodes:**
```bash
   ssh-copy-id devops@192.168.126.137
   ssh-copy-id devops@192.168.126.138
```

3. **Add private key to GitLab CI/CD variables:**
   - Copy content of private key file
   - Add as `SSH_PRIVATE_KEY` variable in GitLab

## 🔧 VM Node Setup

### Node Requirements

- OS: Ubuntu 22.04/24.04 LTS
- RAM: 2 GB minimum
- CPU: 1 core minimum
- Disk: 15 GB
- Network: Bridged adapter

### Node Installation

On each node, run:
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo apt install docker-compose -y

# Add user to docker group
sudo usermod -aG docker $USER

# Create app directory
mkdir -p /home/devops/app

# Reboot or logout/login
```

### Network Configuration

Both VMs use **Bridged Network** in VMware:
- Allows SSH access from external CI/CD runners
- Each VM gets unique IP from local network DHCP

### Alternative: Ngrok Tunnel (for local testing)

If VMs are not accessible from GitLab.com runners:
```bash
# On each node
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-v3-stable-linux-amd64.tgz
./ngrok authtoken <your-token>
./ngrok tcp 22

# Update GitLab variables with ngrok URLs
```

## 🏥 Health Checks

### Application Health

**Backend health check:**
```bash
curl http://localhost:3000/health
```

**Database health check:**
```bash
docker exec database pg_isready -U devops
```

### Monitoring

Check running containers:
```bash
docker-compose ps
```

View logs:
```bash
docker-compose logs -f
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f database
```

## 🧪 Testing

### Test Backend API
```bash
# List all users
curl http://localhost:3000/api/users

# Health check
curl http://localhost:3000/health
```

### Test Database Connection
```bash
docker exec -it database psql -U devops -d devops_db -c "SELECT * FROM users;"
```

### Test Multi-Node Deployment

1. Access Node 1: http://192.168.126.137
2. Access Node 2: http://192.168.126.138
3. Verify both show different hostnames
4. Verify both fetch same user data

## 📊 Deployment Verification

After deployment, verify:

- ✅ All containers running: `docker-compose ps`
- ✅ Frontend accessible on port 80
- ✅ Backend responding on port 3000
- ✅ Database connection established
- ✅ Health checks passing
- ✅ Data displayed correctly on frontend

## 🛠️ Troubleshooting

### Container won't start
```bash
# Check logs
docker-compose logs <service-name>

# Restart service
docker-compose restart <service-name>
```

### Database connection failed
```bash
# Check database is running
docker-compose ps database

# Check database logs
docker-compose logs database

# Verify environment variables
docker-compose config
```

### Network issues
```bash
# Recreate network
docker-compose down
docker network prune
docker-compose up -d
```

## 📝 Notes

### Deployment Considerations

- **VM Accessibility:** Pipeline assumes VMs are accessible from GitLab.com shared runners. For local VMs behind NAT, use ngrok tunnels or comment deployment stages.
  
- **Security:** In production, use secrets management for sensitive data. Current setup uses environment variables for demonstration.

- **Persistence:** Database uses Docker volumes for data persistence across container restarts.

### Known Limitations

- No load balancer configured (accessing nodes directly)
- No database replication between nodes
- Self-signed certificates (HTTP only, no HTTPS)

## 🔐 Security Best Practices

For production deployment:

1. Use HTTPS with valid SSL certificates
2. Implement proper secrets management (HashiCorp Vault, GitLab CI secrets)
3. Set up firewall rules (UFW)
4. Use database password encryption
5. Implement rate limiting
6. Add authentication/authorization
7. Regular security updates

## 📚 Technology Stack

- **Frontend:** React 18, Vite 5
- **Backend:** Node.js 18, Express.js 4
- **Database:** PostgreSQL 15
- **Containerization:** Docker, Docker Compose
- **CI/CD:** GitLab CI/CD
- **Infrastructure:** VMware Workstation, Ubuntu 24.04 LTS

## 👤 Author

DevOps Technical Test Submission

## 📄 License

This project is for technical assessment purposes.
