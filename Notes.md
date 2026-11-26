# Kubernetes Node.js + PostgreSQL Lab Notes

## Deploy & Expose PostgreSQL
```bash
kubectl run postgres-server \
  --image=postgres:16-alpine \
  --port=5432 \
  --env="POSTGRES_PASSWORD=mysecretpassword" \
  --env="POSTGRES_USER=postgres" \
  --env="POSTGRES_DB=postgres"

kubectl expose pod postgres-server \
  --name=postgres-server \
  --type=ClusterIP \
  --port=5432 \
  --target-port=5432
```

## Issues Faced & Resolutions
```text
Issue / Error                                         Root Cause
1 the server could not find the requested resource    ~/.kube/config was overwritten/corrupted (28 bytes) and no active context was set.            
                  
Resolution                                                                                                                                          Copied /mnt/c/Users/Bidyut-IT/.kube/config to ~/.kube/config and ran kubectl config use-context docker-desktop.

Issue / Error                                        Root Cause
Port 3000 conflict during port-forward              Standalone Docker container grafana was already bound to 0.0.0.0:3000.

Resolution
Mapped local port 3001 to service port 3000 (kubectl port-forward svc/node-app 3001:3000).

Issue /Error                                        Root Cause
getaddrinfo EAI_AGAIN postgres-server              After cluster reset, postgres-server pod and service did not exist.

Resolution

Created postgres-server pod and exposed it as a ClusterIP service on port 5432.

Issue / Error                                        Root Cause
password authentication failed for user "postgres"   Mismatch between POSTGRES_PASSWORD in pod and hardcoded password in index.js

Resoluation
Recreated postgres-server with POSTGRES_PASSWORD=mysecretpassword and restarted deployment/node-app.


```

## Useful Commands & Quick Start
```text
# Check pods, services, and endpoints
kubectl get svc,pods,endpoints

# View application logs
kubectl logs deploy/node-app --tail=20

# Restart node-app deployment
kubectl rollout restart deployment node-app

# Check background port-forward process & logs
ps aux | grep "kubectl port-forward"
cat ~/k8s-node-app/port-forward.log

Quick Start
1 Ensure Kubeconfig & Context are Configured
cp /mnt/c/Users/Bidyut-IT/.kube/config ~/.kube/config
kubectl config use-context docker-desktop

2 Run the Automated Startup Script:
cd ~/k8s-node-app
chmod +x start-app.sh
./start-app.sh

3 Verify in Browser or Terminal
curl -s [http://127.0.0.1:3001](http://127.0.0.1:3001)

Expected output:
Hello from Node.js running on Kubernetes! Database Time:


```
