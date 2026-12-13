/**
 * Defines the reviewed CI baseline and enforced native verification requirements.
 *
 * @internal
 */
export const verificationPolicy = Object.freeze({
    workflowFile: 'ci.yml',
    workflowPath: '.github/workflows/ci.yml',
    workflowName: 'CI',
    releaseWorkflowName: 'Release presenter packages',
    requiredJobs: ['Lint, Typecheck, Test & Build'],
    requiredChecks: ['Lint, Typecheck, Test & Build'],
    reviewedCiSha256: '35654052014fcb0f497460801104c4564a52e1a500f9703cf37096a64106c5ea',
});
