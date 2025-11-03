
def call(Map config) {
    script {
        withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials', usernameVariable: 'DOCKER_USERNAME', passwordVariable: 'DOCKER_PASSWORD')]) {
            echo "Logging in to Docker Hub..."
            sh "echo \"${env.DOCKER_PASSWORD}\" | docker login -u \"${env.DOCKER_USERNAME}\" --password-stdin"
            echo "Pushing ${config.imageName}:${config.imageTag} to Docker Hub..."
            sh "docker push ${config.imageName}:${config.imageTag}"
        }
    }
}
