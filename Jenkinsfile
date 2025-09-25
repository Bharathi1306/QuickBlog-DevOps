pipeline {
    agent any
    environment {
        DOCKERHUB_CRED = 'dockerhub-id'         // Docker Hub credential ID
        GITHUB_CRED   = 'github-quickblog'      // GitHub credential ID
        IMAGE_NAME    = 'bharathi136/quickblog' // Docker image name
        IMAGE_TAG     = 'latest'                // Docker image tag
    }
    options {
        timestamps()      // Show timestamps in console log
        skipDefaultCheckout(true)
    }
    stages {

        stage('Checkout Source') {
            steps {
                git(
                    url: 'https://github.com/Bharathi1306/QuickBlog-DevOps',
                    credentialsId: "${GITHUB_CRED}",
                    branch: 'master'
                )
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
                }
            }
        }

        stage('Push Docker Image') {
            steps {
                script {
                    withCredentials([usernamePassword(
                        credentialsId: "${DOCKERHUB_CRED}",
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )]) {
                        sh "echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin"
                        sh "docker push ${IMAGE_NAME}:${IMAGE_TAG}"
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo "Kubernetes deployment placeholder – add kubectl commands here"
                // Example:
                // sh "kubectl apply -f k8s-deployment.yaml"
            }
        }
    }
    post {
        always {
            echo "Cleaning up workspace..."
            cleanWs()
        }
        success {
            echo "✅ Pipeline completed successfully!"
        }
        failure {
            echo "❌ Pipeline failed. Check logs above for errors."
        }
    }
}
