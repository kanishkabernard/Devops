# AWS S3 Deployment Lab

A cloud and DevOps practice project that pairs a static website with a GitHub Actions workflow for synchronizing files to Amazon S3.

## Project overview

The repository explores how a change in version control can trigger a deployment workflow. It includes website source, an S3 deployment workflow, and a separate Docker/Apache experiment.

**Technologies:** Amazon S3, AWS CLI, GitHub Actions, HTML/CSS, Docker, and Apache HTTP Server.

## Repository structure

```text
.github/workflows/deploy.yml   GitHub Actions deployment workflow
project_1/index.html          Static website source
project_1/README.txt          Original project objective
project_1/dockerfile          Docker/Apache experiment
```

## Deployment workflow

The current workflow runs on pushes to `main`:

1. Check out the repository on an Ubuntu runner.
2. Configure AWS credentials using GitHub Actions secrets.
3. Run `aws s3 sync` against the configured S3 bucket.

```mermaid
flowchart LR
    A[Push to main] --> B[GitHub Actions]
    B --> C[Check out repository]
    C --> D[Configure AWS credentials]
    D --> E[Sync repository contents to S3]
```

The workflow references these repository secret names:

| Secret name | Purpose |
| --- | --- |
| `AWSACCESSKEYID` | AWS access key ID used by the workflow |
| `AWSSECRETACCESSKEY` | Corresponding AWS secret access key |
| `REGION` | AWS region |
| `S3BUCKETNAME` | Destination S3 bucket name |

## Preview the website locally

With Python 3 installed, run from the repository root:

```bash
python3 -m http.server 8000 --directory project_1
```

Open [localhost:8000](http://localhost:8000) in a browser. Stop the local server with `Ctrl+C`.

## Current implementation and limitations

- The checked-in workflow synchronizes the repository root (`.`), rather than only the website directory. The HTML file therefore remains under `project_1/` in the synchronized content.
- The sync command includes `--delete`, so it can remove objects from the destination that are absent locally. Review the destination and source paths before triggering a deployment.
- The original objective mentions CloudFront, but the repository does not contain CloudFront provisioning or configuration. A live deployment and successful workflow run have not been documented here.
- The Dockerfile is a separate experiment; the S3 workflow does not build or deploy it. Its base image, external template dependency, and startup command need review before use.

## Next improvements

- Limit deployments to a dedicated website output directory.
- Use GitHub OIDC and a narrowly scoped AWS IAM role for deployments.
- Add infrastructure as code for the bucket and CloudFront distribution.
- Add workflow validation, deployment checks, and a documented rollback process.
- Record a verified deployment result and architecture diagram once the infrastructure is implemented.
