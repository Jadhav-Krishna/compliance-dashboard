# Kubernetes Manifests

This folder contains Kubernetes manifests for the compliance-dashboard app:

- deployment.yaml: Next.js app with probes, resources, and rolling updates
- service.yaml: ClusterIP service exposing port 80 -> 3000
- ingress.yaml: NGINX Ingress resource (replace dashboard.example.com)
- hpa.yaml: CPU-based autoscaling from 2-10 replicas
- secret.yaml: Example of environment variable configuration

Apply in order:

1. kubectl apply -f secret.yaml
2. kubectl apply -f deployment.yaml
3. kubectl apply -f service.yaml
4. kubectl apply -f ingress.yaml
5. kubectl apply -f hpa.yaml
