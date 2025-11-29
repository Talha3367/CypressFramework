import WebActions from '../Utils/WebActions.js'; // fixed
import TearDown from '../TearDown.js';            // correct
import { AppConfig, sharePointData } from '../../cypress.config.js';


export const sharePointData = {
  sendReportToSharePoint: true,
  sendReportToTeams: false,
  durationInMS: -1,
  getHumanReadableDuration: "",
  totalTest: 0,
  passedTest: 0,
  failedTests: 0,
  skippedTests: 0,
};

export class CypressReporter {
  constructor() {
    this.tearDown = new TearDown();
    this.WebAction = new WebActions();
    this.startedAt = Date.now();
    this.totalTests = 0;
    this.passedTests = 0;
    this.failedTests = 0;
    this.skippedTests = 0;

    this.initializeEvents();
  }

  initializeEvents() {
    // Fired when a test finishes
    Cypress.on('test:after:run', async (test, runnable) => {
      this.totalTests++;
      if (test.state === 'passed') {
        this.passedTests++;
      } else if (test.state === 'failed') {
        this.failedTests++;
        const redColor = '\x1b[31m';
        console.log(`${redColor} Test failed: ${test.err.message}`);
      } else if (test.state === 'pending') {
        this.skippedTests++;
      }
    });

    // Fired after the whole run ends
    Cypress.on('run:end', async (results) => {
      sharePointData.durationInMS = Date.now() - this.startedAt;
      sharePointData.getHumanReadableDuration = await this.WebAction.millisecondsToHMS(sharePointData.durationInMS);
      sharePointData.totalTest = this.totalTests;
      sharePointData.passedTest = this.passedTests;
      sharePointData.failedTests = this.failedTests;
      sharePointData.skippedTests = this.skippedTests;

      console.log(`Finished the run: total: ${this.totalTests}, passed: ${this.passedTests}, failed: ${this.failedTests}`);

      if (sharePointData.sendReportToTeams) {
        const messageStatus = this.failedTests === 0 ? 'All Succeeded' : 'With Failures';
        const teamsMessage = `**Cypress Operation: Tests Completed (${messageStatus})**` + await this.createMessageForTeams();
        await this.tearDown.sendTeamsMessage(sharePointUserData.teamChannelWebhookUrl, teamsMessage);
      }

      if (sharePointData.sendReportToSharePoint) {
        await this.tearDown.sendReportToSharePointServer();
      }
    });
  }

  async createMessageForTeams() {
    let sb = "";
    sb += "<br>";
    sb += `**ProjectName:** ${sharePointUserData.projectName}; **Enviornment:** ${AppConfig.EnvName}`;
    sb += "<br>";
    sb += `**SuiteName:** ${sharePointUserData.suiteName}`;
    sb += "<br>";
    sb += `**Counts: Total:** ${sharePointData.totalTest}; **Passed:** ${sharePointData.passedTest}; **Skipped:** ${sharePointData.skippedTests}; **Failed:** ${sharePointData.failedTests}`;
    sb += "<br>";
    sb += `**Time:** ${sharePointData.getHumanReadableDuration}`;
    sb += "<br>";
    return sb;
  }
}
