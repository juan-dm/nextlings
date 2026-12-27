# Proof: AWS Amplify skill installed and used

Account numbers, keys and sign-in details are left out on purpose.

## 1. Installed (2026-12-25)

| Item | Version | How it was installed |
| --- | --- | --- |
| AWS CLI | 2.44.8 | `brew install awscli` |
| Agent Toolkit for AWS (`aws-core` plugin) | 1.4.0 | `claude plugin install aws-core@claude-plugins-official` |
| `aws-amplify` skill | v3 | `aws agent-toolkit add-skill --skill-name aws-amplify --agent claude-code --region us-east-1` |

Output of the skill install:

```text
Installed aws-amplify (v3) to Claude Code — ~/.claude/skills.
```

Output of `aws agent-toolkit list-installed-skills --region us-east-1` (home folder shortened to `~`):

```json
{
    "skills": [
        {
            "agent": "Claude Code",
            "name": "aws-amplify",
            "path": "~/.claude/skills/aws-amplify/SKILL.md"
        }
    ]
}
```

## 2. Used

Claude Code invoked the `aws-amplify` skill with this request:

> Deploy a one-line static test page to the preview environment on the free Basic plan. No backend, no paid features.

From the skill's `references/getting-started.md`, a plain HTML site goes in `public/` and is deployed with
`aws amplifygen3 deploy --prebuilt public`. The test page is `public/index.html`.

## 3. Deployed (2026-12-25)

Live test page: <https://preview-7qup--amplify-ideas-test.amplify.app>

Region: `eu-north-1` (Stockholm). Environment: `preview`. No backend, integrations or custom domain.

Commands run by Claude Code, following the skill:

```bash
aws amplifygen3 app list --region eu-north-1
aws amplifygen3 create --name amplify-ideas-test --region eu-north-1
aws amplifygen3 deploy --app amplify-ideas-test --prebuilt public --region eu-north-1
```

Output (shortened, console link removed):

```text
✓ App 'amplify-ideas-test' created successfully.
Deploying to App "amplify-ideas-test"
✓ Files uploaded in 0.7s
✓ Deployment succeeded! (3.9s)
Visit: https://preview-7qup--amplify-ideas-test.amplify.app
✓ https://preview-7qup--amplify-ideas-test.amplify.app answers 200 after 1s
```

This first step proved the setup with a test page only.

## 4. The real website (2026-12-27)

Live: <https://nextlings.amplify.app>

App: `nextlings`. Region: `eu-north-1` (Stockholm). Environment: `production`, after a test in `preview`. The AWS account is on the free plan. No backend.

Claude Code used the `aws-amplify` skill again. From its `references/core-routes.md`: a plain site on Amplify cannot set response headers.
So `publish.sh` puts the fonts inside a stylesheet for the page that runs in a visitor's own project folder.

```bash
./publish.sh              # aws amplifygen3 deploy --app nextlings --prebuilt <files> -e preview --region eu-north-1
./publish.sh production   # the same with -e production
```

Output (shortened, console link removed):

```text
Deploying to App "nextlings"
✓ Files uploaded in 0.6s
✓ Deployment succeeded! (4.8s)
Visit: https://nextlings.amplify.app
```

Checked after it: all 20 files online are the same as the local ones, and the front page, the sample and a map in a project folder work in Chrome.
