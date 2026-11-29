# Personal Portfolio

[![Build and Deploy](https://github.com/twanterstappen/portfolio/actions/workflows/build-and-deploy-portfolio.yml/badge.svg)](https://github.com/twanterstappen/portfolio/actions/workflows/build-and-deploy-portfolio.yml)
[![Testing](https://github.com/twanterstappen/portfolio/actions/workflows/python-testing.yml/badge.svg)](https://github.com/twanterstappen/portfolio/actions/workflows/python-testing.yml)
![Website Status](https://img.shields.io/website?url=https%3A%2F%2Ftwanterstappen.nl%2F&up_message=live)
![Python Version](https://img.shields.io/badge/Python-3.15.2-blue?style=flat&logo=python&logoColor=white)
![Flask Version](https://img.shields.io/badge/Flask-3.1.3-blue?style=flat&logo=flask&logoColor=white)
![Gunicorn Version](https://img.shields.io/badge/Gunicorn-27.0.1-blue?style=flat&logo=gunicorn&logoColor=white)
![Nginx base image](https://img.shields.io/badge/Alpine-3.24.4-blue?style=flat&logo=alpinelinux&logoColor=white)


## About the Project

This repository contains the source code for my personal portfolio website, [twanterstappen.nl](https://twanterstappen.nl/). The website showcases my projects, skills, and experiences as an Ethical Hacker.

## Features

- **Achievements**: Dispaly some of my most notable achievements throughout my career.
- **Project Showcase**: Display of selected projects with descriptions and links. *(Work in progress!)*
- **Contact Form**: Allows visitors to get in touch with me directly through the website. *(Work in progress!)*
- **Responsive Design**: Optimized for various devices and screen sizes.




# Deployment

Docker Compose runs Gunicorn and Nginx as non-root users with read-only root filesystems. The `app-instance` volume stores SQLite data across deployments. To carry over an existing SQLite database, copy it into that volume before switching over. Set `SECRET_KEY` and, if needed, `DATABASE_URL` through the Compose environment. The proxy serves HTTP and relies on an upstream proxy for public TLS.

To run a loopback-only preview from PowerShell:

```powershell
$env:PORTFOLIO_BIND_ADDRESS = '127.0.0.1'
$env:PORTFOLIO_HTTP_PORT = '8080'
$env:PORTFOLIO_SECONDARY_PORT = '8443'
docker compose --env-file .env.example -p portfolio-preview up --build -d --wait
```

Open [the local portfolio](http://127.0.0.1:8080/). Stop the preview with `docker compose -p portfolio-preview stop`.

## Secret scanning

Install the Gitleaks hook once per clone:

```sh
uv tool install pre-commit
pre-commit install
```

The hook scans staged changes before each commit. Use GitHub push protection as a second check for contributors whose local hooks are missing or skipped.
