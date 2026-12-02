const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const rootDir = path.resolve(__dirname, '..');
const reportPath = path.join(rootDir, 'reports', 'results.json');
const analysisPath = path.join(rootDir, 'reports', 'failure-analysis.md');
const analysisOnly = process.argv.includes('--analyze-only');
const playwrightArgs = process.argv.slice(2).filter((arg) => arg !== '--analyze-only');
const failedStatuses = new Set(['failed', 'timedOut', 'interrupted']);

function collectFailedTests(suites, parents = []) {
  const failures = [];

  for (const suite of suites || []) {
    const suiteTitles = suite.title ? [...parents, suite.title] : parents;
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const results = test.results || [];
        const failedAttempts = results.filter((result) => failedStatuses.has(result.status));
        if (failedAttempts.length === 0) continue;

        const finalResult = results[results.length - 1];
        failures.push({
          title: [...suiteTitles, spec.title].filter(Boolean).join(' › '),
          file: spec.file,
          line: spec.line,
          project: test.projectName || test.projectId || 'unknown project',
          flaky: finalResult && finalResult.status === 'passed',
          result: failedAttempts[failedAttempts.length - 1],
        });
      }
    }

    failures.push(...collectFailedTests(suite.suites, suiteTitles));
  }

  return failures;
}

function classifyFailure(message) {
  if (/toHaveScreenshot|toMatchSnapshot|pixels? .*different|Snapshot:/i.test(message)) {
    return {
      label: 'Visual snapshot mismatch',
      guidance: 'Compare the expected, actual, and diff images. Refresh a baseline only after confirming the UI change is intentional.',
    };
  }
  if (/Expected\s+-[\s\S]*Received\s+\+|Received string|Received Array|Expected: [^\n]+\n\s*Received:/i.test(message)) {
    return {
      label: 'Assertion or test-data mismatch',
      guidance: 'Check the fixture, mock response, and expected behavior. Do not change the expected business value just to match incorrect data.',
    };
  }
  if (/strict mode violation|locator.*resolved to 0 elements|element\(s\) not found/i.test(message)) {
    return {
      label: 'Locator issue',
      guidance: 'Verify the locator against the current page snapshot and use a stable role, label, or documented selector.',
    };
  }
  if (/timeout|timed out|waiting for/i.test(message)) {
    return {
      label: 'Timeout or synchronization issue',
      guidance: 'Check which state was awaited and when it becomes true. Prefer a state-based wait over adding a fixed delay.',
    };
  }
  if (/net::ERR_|ECONN|fetch failed|network.*(fail|error)/i.test(message)) {
    return {
      label: 'Network or environment issue',
      guidance: 'Check the target service, request failure, and test environment before changing assertions.',
    };
  }
  if (/expect\(|AssertionError|toBe|toEqual|toContain/i.test(message)) {
    return {
      label: 'Assertion failure',
      guidance: 'Compare the actual value with the expected behavior. Keep the assertion unless product requirements confirm it is wrong.',
    };
  }
  return {
    label: 'Test/runtime failure',
    guidance: 'Inspect the error context and trace to find the first failing action; do not weaken checks without confirming the intended behavior.',
  };
}

function redact(text) {
  let safeText = text.replace(/\u001b\[[0-9;]*m/g, '');
  for (const [key, value] of Object.entries(process.env)) {
    if (value && /pass|token|secret|credential|api[_-]?key/i.test(key)) {
      safeText = safeText.split(value).join('[REDACTED]');
    }
  }
  return safeText;
}

function formatAttachment(attachment) {
  const attachmentPath = attachment.path;
  if (!attachmentPath) return `- ${attachment.name}`;

  const relativePath = path.relative(path.dirname(analysisPath), attachmentPath);
  const markdownPath = relativePath.split(path.sep).join('/');
  return `- [${attachment.name}](./${markdownPath})`;
}

function createAnalysis(report) {
  const failures = collectFailedTests(report.suites);
  const stats = report.stats || {};
  const lines = [
    '# Automated failure analysis',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    `Tests: ${stats.expected ?? 'unknown'} expected, ${stats.unexpected ?? failures.length} unexpected, ${stats.flaky ?? 0} flaky, ${stats.skipped ?? 0} skipped.`,
    '',
    'This report is diagnostic only. It does not modify tests, snapshots, or application code.',
    '',
  ];

  if (failures.length === 0) {
    lines.push('No failed test attempts were found in the Playwright JSON report.');
  } else {
    lines.push(`## Failed tests (${failures.length})`, '');
    for (const failure of failures) {
      const error = failure.result.error || {};
      const message = redact(error.message || 'No error message was recorded.');
      const classification = classifyFailure(message);

      lines.push(
        `### ${failure.title} — ${failure.project}${failure.flaky ? ' (flaky; passed on a later attempt)' : ''}`,
        '',
        `- Location: \`${failure.file || 'unknown'}${failure.line ? `:${failure.line}` : ''}\``,
        `- Classification: **${classification.label}**`,
        `- Triage: ${classification.guidance}`,
      );

      const attachments = failure.result.attachments || [];
      if (attachments.length > 0) {
        lines.push('- Artifacts:', ...attachments.map(formatAttachment));
      }

      lines.push('', 'Error excerpt:', '', '```text', message.slice(0, 1200), '```', '');
    }
  }

  return `${lines.join('\n')}\n`;
}

function main() {
  let testExitCode = 0;

  if (!analysisOnly) {
    let previousReportMtime = null;
    try {
      previousReportMtime = fs.statSync(reportPath).mtimeMs;
    } catch (error) {
      if (error.code !== 'ENOENT') {
        console.error(`Could not inspect ${path.relative(rootDir, reportPath)}: ${error.message}`);
        process.exitCode = 1;
        return;
      }
    }

    const cliPath = require.resolve('@playwright/test/cli', { paths: [rootDir] });
    const run = spawnSync(process.execPath, [cliPath, 'test', ...playwrightArgs], {
      cwd: rootDir,
      stdio: 'inherit',
    });

    if (run.error) {
      console.error(`Could not start Playwright: ${run.error.message}`);
      process.exitCode = 1;
      return;
    }
    if (run.signal || run.status === null) {
      console.error(`Playwright did not complete${run.signal ? ` (signal: ${run.signal})` : ''}; refusing to analyze a possibly stale report.`);
      process.exitCode = 1;
      return;
    }
    testExitCode = run.status;

    try {
      const currentReportMtime = fs.statSync(reportPath).mtimeMs;
      if (previousReportMtime !== null && currentReportMtime <= previousReportMtime) {
        console.error(`Playwright did not refresh ${path.relative(rootDir, reportPath)}; refusing to analyze stale results.`);
        process.exitCode = testExitCode || 1;
        return;
      }
    } catch (error) {
      console.error(`Playwright did not produce ${path.relative(rootDir, reportPath)}: ${error.message}`);
      process.exitCode = testExitCode || 1;
      return;
    }
  }

  try {
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    fs.writeFileSync(analysisPath, createAnalysis(report), 'utf8');
    console.log(`Failure analysis written to ${path.relative(rootDir, analysisPath)}.`);
  } catch (error) {
    console.error(`Could not generate failure analysis from ${path.relative(rootDir, reportPath)}: ${error.message}`);
    process.exitCode = testExitCode || 1;
    return;
  }

  process.exitCode = testExitCode;
}

main();
