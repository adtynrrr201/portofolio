
def call(Map config) {
    script {
        echo "Building ${config.imageName}:${config.imageTag}..."
        sh "docker build -t ${config.imageName}:${config.imageTag} ${config.path}"
    }
}
