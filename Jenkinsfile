pipeline {
    agent any

    stages {
        stage("Run Backend") {
            steps {
                echo 'Executing npm commands'
                nodejs('node-22.18') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }
    }
}
