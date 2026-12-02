# DevOps Lab - CI/CD Pipelines

A small Node.js app with two CI/CD pipelines that build, test and deploy it automatically.

| Path | What it is |
| --- | --- |
| `app/` | Node.js app, tests and Dockerfile |
| `.github/workflows/ci-cd.yml` | GitHub Actions: build & test → push image to GHCR → deploy to a kind cluster |
| `Jenkinsfile` | Jenkins: checkout → install → test → build image → deploy container → smoke test |
| `jenkins/` | Jenkins image with Node.js, Docker CLI, plugins and the pipeline job (JCasC) |
| `k8s/deployment.yaml` | Deployment + Service used by the GitHub Actions deploy job |

## Run Jenkins locally

```sh
docker network create cicd
docker volume create jenkins_home
echo "JENKINS_ADMIN_PASSWORD=<password>" > scripts/jenkins.env
docker compose -f jenkins/compose.yaml up -d --build
```

Jenkins is on http://localhost:8081 and the deployed app on http://localhost:8090.
