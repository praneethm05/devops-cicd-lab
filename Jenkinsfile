pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    environment {
        IMAGE = "cicd-demo:${env.BUILD_NUMBER}"
        CONTAINER = "cicd-demo"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Install') {
            steps {
                dir('app') {
                    sh 'node --version'
                    sh 'npm ci'
                }
            }
        }

        stage('Test') {
            steps {
                dir('app') {
                    sh 'npm test'
                }
            }
        }

        stage('Build Image') {
            steps {
                sh '''
                  docker build \
                    --build-arg APP_VERSION=jenkins-build-${BUILD_NUMBER} \
                    --build-arg BUILT_BY=Jenkins \
                    -t ${IMAGE} -t cicd-demo:latest app
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                  docker rm -f ${CONTAINER} || true
                  docker run -d --name ${CONTAINER} --network cicd \
                    -p 8090:3000 --restart unless-stopped ${IMAGE}
                '''
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                  sleep 3
                  curl -sf http://${CONTAINER}:3000/health
                '''
            }
        }
    }

    post {
        success {
            echo "Deployed ${IMAGE} on http://localhost:8090"
        }
        failure {
            echo 'Pipeline failed'
        }
    }
}
