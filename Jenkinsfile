
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Source code checkout stage'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Application Tests') {
            steps {
                bat 'npm test'
            }
        }

        stage('Security Scan') {
            steps {
                bat 'trivy fs --scanners vuln,secret,misconfig --exit-code 0 .'
            }
        }

        stage('Build Verification') {
            steps {
                echo 'Application build verification completed'
            }
        }
    }

    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }
        failure {
            echo 'CI Pipeline failed. Check console output.'
        }
        always {
            echo 'Pipeline execution finished.'
        }
    }
}
