# Node.js & PostgreSQL Deployment on Kubernetes (WSL2 + Docker Desktop)
<img width="2784" height="1318" alt="image" src="https://github.com/user-attachments/assets/aef695b5-7b64-44b3-b732-cb9dafb28277" />

A containerized Node.js (Express + pg ) web application deployed on a local Kubernetes cluster docker-desktop inside Ubuntu WSL2, connected to a PostgreSQL database pod via Kubernetes internal DNS and automated with a startup script.



## Architecture Overview

 **Environment: ** Windows 11 + Ubuntu WSL2 + Docker Desktop Kubernetes desktop-control-plane
** Application Tier: ** node-app NodePort Service on port 3000, port-forwarded locally to 127.0.0.1:3001 to avoid port 3000 conflict with Grafana
** Database Tier: ** postgres-server postgres:16-alpine exposed internally via a ClusterIP Service on port 5432
** Automation: ** start-app.sh verifies cluster readiness, applies manifests, ensures database availability, and runs background `kubectl port-forward`

---

## Project Structure

```text
k8s-node-app/
├── Dockerfile
├── deployment.yaml     # Kubernetes Deployment & NodePort Service for node-app
├── index.js            # Express server querying PostgreSQL timestamp
├── package.json
├── start-app.sh        # Automated startup & port-forwarding script
├── port-forward.log    # Background port-forward logs
