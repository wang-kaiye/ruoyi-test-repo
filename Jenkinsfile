pipeline {
    agent any

    options {
        timeout(time: 15, unit: 'MINUTES')
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout Gitee') {
            steps {
                git branch: 'main',
                    url: 'https://gitee.com/vVANgE888/test-ruoyii.git'
            }
        }

        stage('API Test') {
            steps {
                sh '''
                    python3 -m venv .venv
                    . .venv/bin/activate
                    pip install -q -r docs/接口测试/api-automatic-frame-demo/requirements.txt
                    pip install -q "urllib3<2"
                    cd docs/接口测试/api-automatic-frame-demo
                    BASE_URL=http://127.0.0.1:8081 \
                    DB_PORT=3307 \
                    EXCEL_FILE=./data/用户管理接口用例.xlsx \
                    python -m pytest -q \
                      --alluredir=./report/json_report \
                      --clean-alluredir || true
                '''
            }
        }

        stage('Allure Report') {
            steps {
                allure includeProperties: false,
                    jdk: '',
                    results: [[path: 'docs/接口测试/api-automatic-frame-demo/report/json_report']]
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'docs/接口测试/api-automatic-frame-demo/report/pytest-result.txt,docs/接口测试/api-automatic-frame-demo/report/json_report/**', allowEmptyArchive: true
        }
    }
}
