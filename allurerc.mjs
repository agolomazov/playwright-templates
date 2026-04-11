import { defineConfig } from 'allure';
import { qualityGateDefaultRules } from 'allure/rules';

export default defineConfig({
  name: 'CommitTMS',
  output: './allure-report',
  historyPath: './history.jsonl',
  appendHistory: true,
  qualityGate: {
    rules: [
      {
        maxFailures: 5,
        fastFail: true,
      },
    ],
    use: [...qualityGateDefaultRules],
  },
  plugins: {
    log: {
      options: {
        groupBy: 'none',
        filter: ({ status }) => status === 'failed' || status === 'broken',
      },
    },
    dashboard: {
      options: {
        singleFile: false,
        reportName: 'CommitTMS - Графики прохождения тестов',
        reportLanguage: 'ru',
        publish: true,
        theme: 'dark',
      },
    },
    awesome: {
      options: {
        singleFile: false,
        reportLanguage: 'ru',
        reportName: 'CommitTMS - UI Тесты Авторизованной части',
        groupBy: ['module', 'parentSuite', 'suite', 'subSuite'],
        timeline: {
          minDuration: 0,
        },
        publish: true,
      },
    },
  },
  variables: {
    'App Version': '2.5.1',
    'Test Suite': 'Regression v1.2',
    'Launch Date': new Date().toLocaleDateString(),
    'Build Number': '#1234',
    Environment: 'Staging',
  },
});
