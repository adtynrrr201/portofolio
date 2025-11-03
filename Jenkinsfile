@Library('_') _

pipeline {
    agent any

    environment {
        DOCKER_HUB_USERNAME = "your-dockerhub-username"
        BACKEND_IMAGE_NAME = "${DOCKER_HUB_USERNAME}/backend"
        FRONTEND_IMAGE_NAME = "${DOCKER_HUB_USERNAME}/frontend"
        IMAGE_TAG = "1.0"
    }

    stages {
        stage('Build') {
            when {
                branch 'main'
            }
            parallel {
                stage('Build Backend') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock'
                        }
                    }
                    steps {
                        buildApp(imageName: env.BACKEND_IMAGE_NAME, imageTag: env.IMAGE_TAG, path: './backend')
                    }
                }
                stage('Build Frontend') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock'
                        }
                    }
                    steps {
                        buildApp(imageName: env.FRONTEND_IMAGE_NAME, imageTag: env.IMAGE_TAG, path: './portfolio-react')
                    }
                }
            }
        }

        stage('Test') {
            when {
                branch 'main'
            }
            stage('Test Backend') {
                agent {
                    docker {
                        image 'python:3.12'
                    }
                }
                steps {
                    script {
                        echo "Running backend tests..."
                        sh "pip install -r ./backend/requirements.txt"
                        dir('backend') {
                            sh "python manage.py test"
                        }
                    }
                }
            }
        }

        stage('Push') {
            when {
                branch 'main'
            }
            parallel {
                stage('Push Backend Image') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock'
                        }
                    }
                    steps {
                        pushApp(imageName: env.BACKEND_IMAGE_NAME, imageTag: env.IMAGE_TAG)
                    }
                }
                stage('Push Frontend Image') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock'
                        }
                    }
                    steps {
                        pushApp(imageName: env.FRONTEND_IMAGE_NAME, imageTag: env.IMAGE_TAG)
                    }
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            agent {
                docker {
                    image 'bitnami/kubectl:latest'
                }
            }
            steps {
                script {
                    echo "Deploying to Kubernetes..."
                    sh "kubectl config get-contexts"
                    sh "kubectl config use-context my-kube-context"
                    sh "sed -i "s|your-dockerhub-username/backend:latest|${env.BACKEND_IMAGE_NAME}:${env.IMAGE_TAG}|g" k8s/backend-deployment.yml"
                    sh "sed -i "s|your-dockerhub-username/frontend:latest|${env.FRONTEND_IMAGE_NAME}:${env.IMAGE_TAG}|g" k8s/frontend-deployment.yml"
                    sh "kubectl apply -f k8s/"
                }
            }
        }
    }
}
