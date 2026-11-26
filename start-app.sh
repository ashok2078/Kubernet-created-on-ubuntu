#!/bin/bash
set -e

cd /home/bidyut-it/k8s-node-app

echo "🔄 Waiting for Kubernetes API server to be ready..."
until kubectl cluster-info &>/dev/null; do
    sleep 3
done
echo "✅ Kubernetes cluster is online!"

echo "🚀 Applying node-app deployment & service..."
kubectl apply -f deployment.yaml

echo "🐘 Ensuring postgres-server pod & service exist..."
if ! kubectl get pod postgres-server &>/dev/null; then
    kubectl run postgres-server \
        --image=postgres:16-alpine \
        --port=5432 \
        --env="POSTGRES_PASSWORD=mysecretpassword" \
        --env="POSTGRES_USER=postgres" \
        --env="POSTGRES_DB=postgres"
fi

if ! kubectl get svc postgres-server &>/dev/null; then
    kubectl expose pod postgres-server \
        --name=postgres-server \
        --type=ClusterIP \
        --port=5432 \
        --target-port=5432
fi

echo "⏳ Waiting for pods to be Ready..."
kubectl wait --for=condition=Ready pod -l app=node-app --timeout=90s
kubectl wait --for=condition=Ready pod/postgres-server --timeout=90s

echo "📦 Checking pod status..."
kubectl get pods

# Purane port-forward (3001:3000) process ko kill karein taaki port collision na ho
pkill -f "kubectl port-forward svc/node-app 3001:3000" 2>/dev/null || true

echo "🚀 Starting port-forwarding for node-app on port 3001..."
nohup kubectl port-forward svc/node-app 3001:3000 > port-forward.log 2>&1 &
sleep 2

echo "✨ All set! You can now access your app at http://127.0.0.1:3001"
