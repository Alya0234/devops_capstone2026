# Experiment 15 – Kubernetes Backup and Disaster Recovery

## Objective
To back up Kubernetes deployment and service configurations and provide a recovery procedure.

## Backup Contents
- capstone-deployments.yaml – Application deployment configurations.
- capstone-services.yaml – Application service configurations.
- deployments-backup.yaml – Initial deployment export.
- services-backup.yaml – Initial service export.
- configmaps-backup.yaml – ConfigMap export.
- pvc-backup.yaml – PVC export (no PVCs existed at backup time).

## Recovery Procedure
1. Start the Minikube cluster.
2. Set the Kubernetes context to Minikube.
3. Apply the deployment backup:
   `kubectl apply -f backups\capstone-deployments.yaml`
4. Apply the service backup:
   `kubectl apply -f backups\capstone-services.yaml`
5. Verify deployments:
   `kubectl get deployments`
6. Verify pods:
   `kubectl get pods`
7. Verify services:
   `kubectl get services`

## Observations
The Capstone application used Kubernetes Deployments and Services. No application PVCs or Secrets were present in the default namespace during this backup. The backup files preserve resource configuration for recovery.

## Limitation
This procedure backs up Kubernetes resource definitions, not persistent application data or container images. Production disaster recovery should also include off-cluster backups, secure secret management, image registry availability, and tested data restoration.
