# Serverless Resume Site

A minimalist developer resume site deployed with a serverless architecture and automated CI/CD.

- **Live Site:** https://josiya24.github.io/serverless-resume-site/
- **Visitor Counter API:** https://resume-visitor-counter.josiyajolly.workers.dev

## Architecture

```mermaid
flowchart LR
    U[Browser / Visitor] -->|GET HTML/CSS/JS| GHP[GitHub Pages]
    U -->|fetch /| CW[Cloudflare Worker]
    CW <-->|Read & Increment| KV[(Workers KV: RESUME_COUNTER)]
    DEV[git push main] --> GHA[GitHub Actions]
    GHA -->|Deploy ./frontend| GHP
