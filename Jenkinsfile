// Jenkinsfile (Declarative Pipeline)

pipeline {
    agent any // Global agent, can be overridden per stage

    environment {
        // These variables should ideally be configured as Jenkins environment variables
        // or passed as parameters to the build.
        // For demonstration, we'll define them here.
        DOCKER_HUB_USERNAME = "your-dockerhub-username" // TODO: Replace with your Docker Hub username
        BACKEND_IMAGE_NAME = "${DOCKER_HUB_USERNAME}/backend"
        FRONTEND_IMAGE_NAME = "${DOCKER_HUB_USERNAME}/frontend"
        IMAGE_TAG = "1.0"
        // DOCKER_USERNAME and DOCKER_PASSWORD should be Jenkins credentials
        // DOCKER_USERNAME = credentials('docker-username') // Example of using Jenkins credentials
        // DOCKER_PASSWORD = credentials('docker-password') // Example of using Jenkins credentials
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
                            args '-v /var/run/docker.sock:/var/run/docker.sock' // Mount docker socket for dind
                        }
                    }
                    steps {
                        script {
                            echo "Building backend Docker image..."
                            sh "docker build -t ${env.BACKEND_IMAGE_NAME}:${env.IMAGE_TAG} ./backend"
                        }
                    }
                }
                stage('Build Frontend') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock' // Mount docker socket for dind
                        }
                    }
                    steps {
                        script {
                            echo "Building frontend Docker image..."
                            sh "docker build -t ${env.FRONTEND_IMAGE_NAME}:${env.IMAGE_TAG} ./portfolio-react"
                        }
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
                        dir('backend') { // Change directory to backend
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
                            args '-v /var/run/docker.sock:/var/run/docker.sock' // Mount docker socket for dind
                        }
                    }
                    steps {
                        // Assuming DOCKER_USERNAME and DOCKER_PASSWORD are configured as Jenkins credentials
                        // with ID 'docker-hub-credentials'
                        withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials', usernameVariable: 'DOCKER_USERNAME', passwordVariable: 'DOCKER_PASSWORD')]) {
                            script {
                                echo "Logging in to Docker Hub..."
                                sh "echo "${env.DOCKER_PASSWORD}" | docker login -u "${env.DOCKER_USERNAME}" --password-stdin"
                                echo "Pushing backend image to Docker Hub..."
                                sh "docker push ${env.BACKEND_IMAGE_NAME}:${env.IMAGE_TAG}"
                            }
                        }
                    }
                }
                stage('Push Frontend Image') {
                    agent {
                        docker {
                            image 'docker:20.10.16'
                            args '-v /var/run/docker.sock:/var/run/docker.sock' // Mount docker socket for dind
                        }
                    }
                    steps {
                        withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials', usernameVariable: 'DOCKER_USERNAME', passwordVariable: 'DOCKER_PASSWORD')]) {
                            script {
                                echo "Logging in to Docker Hub..."
                                sh "echo "${env.DOCKER_PASSWORD}" | docker login -u "${env.DOCKER_USERNAME}" --password-stdin"
                                echo "Pushing frontend image to Docker Hub..."
                                sh "docker push ${env.FRONTEND_IMAGE_NAME}:${env.IMAGE_TAG}"
                            }
                        }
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
                    // entrypoint: [''] // Not directly supported in declarative agent, handled by sh command
                }
            }
            steps {
                script {
                    echo "Deploying to Kubernetes..."
                    // Ensure kubectl is configured with access to your cluster
                    // The Kubernetes context 'my-kube-context' needs to be available on the agent
                    // or configured via Jenkins credentials/kubeconfig.
                    sh "kubectl config get-contexts"
                    sh "kubectl config use-context my-kube-context" // TODO: Replace with your Kubernetes context name
                    sh "sed -i "s|your-dockerhub-username/backend:latest|${env.BACKEND_IMAGE_NAME}:${env.IMAGE_TAG}|g" k8s/backend-deployment.yml"
                    sh "sed -i "s|your-dockerhub-username/frontend:latest|${env.FRONTEND_IMAGE_NAME}:${env.IMAGE_TAG}|g" k8s/frontend-deployment.yml"
                    sh "kubectl apply -f k8s/"
                }
            }
        }
    }
}
