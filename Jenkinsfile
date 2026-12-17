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
                    rm -rf report/json_report
                    for f in ./data/用户管理接口用例.xlsx ../角色管理/*.xlsx ../部门管理/*.xlsx ../菜单管理/*.xlsx ../字典管理/*.xlsx ../通知公告/*.xlsx ../日志管理/*.xlsx ../定时任务/*.xlsx; do
                      echo "===== RUN $f ====="
                      BASE_URL=http://127.0.0.1:8081 \
                      DB_PORT=3307 \
                      EXCEL_FILE="$f" \
                      python -m pytest -q \
                        --alluredir=./report/json_report || true
                    done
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
