pipeline {
    agent any

    environment {
        DOCKERHUB_USERNAME = 'ahaddevops1234'
        IMAGE_TAG = 'dev'
        KUBE_NAMESPACE = 'development'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub...'
                checkout scm
            }
        }

        stage('Test Frontend') {
            steps {
                echo 'Testing frontend...'
                dir('src/frontend') {
                    sh 'npm install'
                    sh 'npm test'
                    sh 'npm run lint'
                }
            }
        }

        stage('Test User Service') {
            steps {
                echo 'Testing user service...'
                dir('src/user-service') {
                    sh 'npm install'
                    sh 'npm test'
                    sh 'npm run lint'
                }
            }
        }

        stage('Test Product Service') {
            steps {
                echo 'Testing product service...'
                dir('src/product-service') {
                    sh 'npm install'
                    sh 'npm test'
                    sh 'npm run lint'
                }
            }
        }

        stage('Test Order Service') {
            steps {
                echo 'Testing order service...'
                dir('src/order-service') {
                    sh 'npm install'
                    sh 'npm test'
                    sh 'npm run lint'
                }
            }
        }

        stage('Test Notification Service') {
            steps {
                echo 'Testing notification service...'
                dir('src/notification-service') {
                    sh 'npm install'
                    sh 'npm test'
                    sh 'npm run lint'
                }
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker images...'
                sh 'docker build -t $DOCKERHUB_USERNAME/frontend:$IMAGE_TAG ./src/frontend'
                sh 'docker build -t $DOCKERHUB_USERNAME/user-service:$IMAGE_TAG ./src/user-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/product-service:$IMAGE_TAG ./src/product-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/order-service:$IMAGE_TAG ./src/order-service'
                sh 'docker build -t $DOCKERHUB_USERNAME/notification-service:$IMAGE_TAG ./src/notification-service'
            }
        }

        stage('Docker Push') {
            steps {
                echo 'Pushing Docker images to Docker Hub...'
                sh 'docker push $DOCKERHUB_USERNAME/frontend:$IMAGE_TAG'
                sh 'docker push $DOCKERHUB_USERNAME/user-service:$IMAGE_TAG'
                sh 'docker push $DOCKERHUB_USERNAME/product-service:$IMAGE_TAG'
                sh 'docker push $DOCKERHUB_USERNAME/order-service:$IMAGE_TAG'
                sh 'docker push $DOCKERHUB_USERNAME/notification-service:$IMAGE_TAG'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo 'Deploying application to Kubernetes...'
                sh 'kubectl apply -f k8s/namespace.yaml'
                sh 'kubectl apply -f k8s/configmap.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/secret.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/frontend-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/user-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/product-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/order-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/notification-deployment.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/services.yaml -n $KUBE_NAMESPACE'
                sh 'kubectl apply -f k8s/network-policy.yaml -n $KUBE_NAMESPACE'
            }
        }

        stage('Verify Deployment') {
            steps {
                echo 'Verifying Kubernetes deployment...'
                sh 'kubectl get pods -n $KUBE_NAMESPACE'
                sh 'kubectl get svc -n $KUBE_NAMESPACE'
                sh 'kubectl get deployments -n $KUBE_NAMESPACE'
            }
        }
    }

    post {
        success {
            echo 'Jenkins pipeline completed successfully!'
        }

        failure {
            echo 'Jenkins pipeline failed. Please check console output.'
        }
    }
}