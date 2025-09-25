pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = 'dockerhub-id'       // Docker Hub credentials ID
        GITHUB_CREDENTIALS = 'github-quickblog'      // GitHub credentials ID
        IMAGE_NAME = 'bharathi136/quickblog:latest'  // Docker image
        KUBE_CONFIG = '/var/lib/jenkins/.kube/config' // Kubeconfig path for Jenkins user
    }

    options {
        skipDefaultCheckout(true) // Avoid double Git checkout
        timestamps()              // Add timestamps to console logs
        ansiColor('xterm')        // For colored logs
    }

    stages {

        stage('Checkout Source') {
            steps {
                git(
                    url: 'https://github.com/Bharathi1306/QuickBlog-DevOps',
                    branch: 'master',
                    credentialsId: "${GITHUB_CREDENTIALS}"
                )
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    // Ensure Jenkins user can access Docker without sudo
                    sh "docker build -t ${IMAGE_NAME} ."
                }
            }
        }

        stage('Push Docker Image') {
            steps {
                script {
                    withDockerRegistry(credentialsId: "${DOCKERHUB_CREDENTIALS}", url: '') {
                        sh "docker push ${IMAGE_NAME}"
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    // Apply Kubernetes manifests using Jenkins user's kubeconfig
                    sh "kubectl apply -f quickblog.yaml --kubeconfig ${KUBE_CONFIG}"
                }
            }
        }
    }

    post {
        always {
            echo "Cleaning up workspace..."
            cleanWs()
        }
        success {
            echo "✅ QuickBlog Pipeline completed successfully!"
        }
        failure {
            echo "❌ Pipeline failed. Check the logs above for errors."
        }
    }
}
