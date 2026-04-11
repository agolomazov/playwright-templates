import { defineConfig } from 'allure';
import { qualityGateDefaultRules } from 'allure/rules';

const allChartsDefaultValues = [
  {
    type: "currentStatus",
    title: "Current status",
    statuses: ["passed", "failed", "broken", "skipped", "unknown"], //included statuses
    metric: "passed", // status used to calculate the central percentage value
  },

  {
    type: "testResultSeverities",
    title: "Test results by severities",
    levels: ["blocker", "critical", "normal", "minor", "trivial"],  //included severities
    statuses: ["passed", "failed", "broken", "skipped", "unknown"], //included statuses
    includeUnset: true, //whether to show the “No severity“ section
  },

  {
    type: "statusDynamics",
    title: "Status dynamics",
    limit: 10, // number of shown runs, including the latest
    statuses: ["passed", "failed", "broken", "skipped", "unknown"], //included statuses
  },

  {
    type: "statusTransitions",
    title: "Status transitions",
    limit: 10, // number of shown runs, including the latest
  },

  {
    type: "testBaseGrowthDynamics",
    title: "Test base growth dynamics",
    statuses: ["passed", "failed", "broken", "skipped", "unknown"], //included statuses
    limit: 10, // number of shown runs, including the latest
  },  

  {
    type: "coverageDiff",
    title: "Coverage diff map",
  },

  {
    type: "successRateDistribution",
    title: "Success rate distribution",
  },

  {
    type: "problemsDistribution",
    title: "Problems distribution by environment",
    by: "environment", //can only be grouped by environments
  },

  {
    type: "stabilityDistribution",
    title: "Stability distribution by features",
    threshold: 90, // acceptable stability level in %
    skipStatuses: ["skipped", "unknown"], //skipped test statuses
    groupBy: "feature", //by what label to group the tests together
  },

  {
    type: "stabilityDistribution",
    title: "Stability distribution by epics",
    threshold: 90, // acceptable stability level in %
    skipStatuses: ["skipped", "unknown"], //skipped test statuses
    groupBy: "epic", //by what label to group the tests together
  },

  {
    type: "stabilityDistribution",
    title: "Stability distribution by stories",
    threshold: 90,  // acceptable stability level in %
    skipStatuses: ["skipped", "unknown"], //skipped test statuses
    groupBy: "story", //by what label to group the tests together
  },

  {
    type: "durations",
    title: "Durations histogram",
    groupBy: "none", //whether to group the tests by layer (other labels not supported)
  },

  {
    type: "durations",
    title: "Durations by layer histogram",
    groupBy: "layer", //whether to group the tests by layer (other labels not supported)
  },

  {
    type: "durationDynamics",
    title: "Durations dynamics",
    limit: 10, // number of shown runs, including the latest
  },

  {
    type: "statusAgePyramid",
    title: "Status age pyramid",
    limit: 10, // number of shown runs, including the latest
  },

  {
    type: "testingPyramid",
    title: "Testing pyramid",
    layers: ["unit", "integration", "e2e"], //layers of the pyramid, bottom to top
  },
];

export default defineConfig({
  name: 'CommitTMS',
  output: './allure-report',
  // historyPath: './history.jsonl',
  // appendHistory: true,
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
        groupBy: ["epic", "feature", "story"],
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
        layout: allChartsDefaultValues, 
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
        charts: allChartsDefaultValues,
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
