pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = 'dockerhub-id'  // your Jenkins Docker credential ID
        GITHUB_CREDENTIALS = 'github-id'       // your Jenkins GitHub credential ID
        IMAGE_NAME = 'bharathi136/quickblog'
    }

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/Bharathi1306/QuickBlog-DevOps.git', credentialsId: "${GITHUB_CREDENTIALS}"
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    docker.build("${IMAGE_NAME}:latest", ".")
                }
            }
        }

        stage('Push Docker Image') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', "${DOCKERHUB_CREDENTIALS}") {
                        docker.image("${IMAGE_NAME}:latest").push()
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl apply -f quickblog.yaml
                '''
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished!'
        }
    }
}
