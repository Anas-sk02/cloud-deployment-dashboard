# Cloud Deployment Dashboard

A Cloud Computing assignment project: a Next.js + TypeScript + Tailwind CSS
dashboard that documents deploying a containerized web app to AWS EC2.
No backend, database, or external API calls — purely a static/SSR frontend.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Docker (multi-stage build, `output: standalone`)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm install
npm run build
npm start
```

## Run with Docker

```bash
docker build -t cloud-deployment-dashboard .
docker run -d -p 3000:3000 --name cloud-dashboard cloud-deployment-dashboard
```

Visit http://localhost:3000

## Deploy to AWS EC2

1. Launch an EC2 instance (Amazon Linux 2023 or Ubuntu), open inbound port
   3000 (or 80, with a reverse proxy) in its security group.
2. Install Docker on the instance:
   ```bash
   sudo yum update -y && sudo yum install -y docker
   sudo service docker start
   sudo usermod -aG docker ec2-user
   ```
3. Copy the project to the instance (via `scp` or `git clone`).
4. Build and run the container:
   ```bash
   docker build -t cloud-deployment-dashboard .
   docker run -d -p 3000:3000 --restart unless-stopped cloud-deployment-dashboard
   ```
5. Visit `http://<EC2-public-IP>:3000` in a browser.

## Editing student info

Update the placeholder values in `components/StudentInfo.tsx`
(`FIELDS` array) with your Name, Roll Number, Section, and Subject.

## Project structure

```
app/                 App Router entry (layout, page, global styles)
components/          Navbar, Hero, TechStack, Workflow, StudentInfo, Footer
Dockerfile           Multi-stage build for a small production image
.dockerignore
.gitignore
```
