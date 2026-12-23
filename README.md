
# AWS EC2 Calculator Web Application

A frontend calculator application built using HTML, CSS and JavaScript, deployed on an AWS EC2 Ubuntu instance using Nginx.

This project demonstrates practical experience with AWS cloud infrastructure, Linux server administration, Nginx configuration, networking and Git/GitHub.

## Live Demo

**Application URL:** http://32.237.89.240/

> Replace YOUR-EC2-PUBLIC-IP with your current EC2 public IP address.

## Project Overview

This project involves developing a basic calculator application and hosting it on an AWS EC2 virtual machine.

Nginx serves the static website files and handles HTTP requests on port 80.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web application structure |
| CSS3 | Application styling |
| JavaScript | Calculator functionality |
| AWS EC2 | Cloud virtual machine |
| Ubuntu Linux | Server operating system |
| Nginx | Web server |
| AWS Security Groups | Network access control |
| Git | Version control |
| GitHub | Source code hosting |

## Application Features

- Addition
- Subtraction
- Multiplication
- Division
- Clear operation
- Delete operation
- Browser-based calculator interface

## Deployment Architecture

```text
                 Internet Users
                       |
                  HTTP Request
                    TCP 80
                       |
                       v
              AWS Security Group
                 Inbound Port 80
                       |
                       v
                   AWS EC2
                 Ubuntu Linux
                       |
                       v
                    Nginx
                  Web Server
                       |
                       v
             /var/www/calculator/
                       |
              -------------------
              |        |        |
          index.html style.css script.js
              |        |        |
              -------------------
                       |
                       v
              Calculator Website
                User's Browser
```

## AWS Deployment Steps

### 1. Launch AWS EC2 Instance

- Launched an Ubuntu EC2 instance.
- Connected to the instance using SSH.
- Used Ubuntu Linux terminal for server administration.

### 2. Install Nginx

Update package repositories:

```bash
sudo apt update
```

Install Nginx:

```bash
sudo apt install nginx -y
```

Enable and start Nginx:

```bash
sudo systemctl enable --now nginx
```

Verify Nginx status:

```bash
sudo systemctl status nginx
```

### 3. Deploy Application Files

Create the web root directory:

```bash
sudo mkdir -p /var/www/calculator
```

Copy application files:

```bash
sudo cp ~/calculator-app/index.html \
~/calculator-app/style.css \
~/calculator-app/script.js \
/var/www/calculator/
```

Set directory permissions:

```bash
sudo chmod -R 755 /var/www/calculator
```

### 4. Configure Nginx

Create the Nginx site configuration:

```bash
sudo nano /etc/nginx/sites-available/calculator
```

Nginx configuration:

```nginx
server {
    listen 80;
    listen [::]:80;

    server_name _;

    root /var/www/calculator;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/calculator /etc/nginx/sites-enabled/
```

Remove the default site:

```bash
sudo rm /etc/nginx/sites-enabled/default
```

Test Nginx configuration:

```bash
sudo nginx -t
```

Reload Nginx:

```bash
sudo systemctl reload nginx
```

### 5. Configure AWS Security Group

Configured inbound rules to control network access to the EC2 instance.

| Type | Protocol | Port | Source |
|---|---|---|---|
| HTTP | TCP | 80 | 0.0.0.0/0 |
| SSH | TCP | 22 | Restricted administrator IP |

- HTTP port 80 allows public users to access the calculator.
- SSH port 22 restricts remote administration to an approved IP address.

### 6. Verify Application Deployment

Verify Nginx locally:

```bash
curl -I http://localhost
```

Verify public HTTP connectivity from the local computer:

```bash
curl -I http://YOUR-EC2-PUBLIC-IP/
```

Expected response:

```text
HTTP/1.1 200 OK
Server: nginx/1.28.3 (Ubuntu)
```

Successfully accessed the calculator through the EC2 public IP address using a web browser.

## Project Screenshots

### 1. AWS EC2 Instance

![AWS EC2 Instance](screenshots/01-ec2-instance.webp)

### 2. Live Calculator Application

![Live Calculator](screenshots/02-live-calculator.webp)

### 3. Calculator Functionality

![Calculator Operation](screenshots/03-calculator-operation.webp)

### 4. Nginx Service Status

![Nginx Status](screenshots/04-nginx-status.webp)

### 5. Public HTTP Connectivity Verification

![Public HTTP Verification](screenshots/05-public-http-verification.webp)

### 6. GitHub Repository

![GitHub Repository](screenshots/06-github-repository.webp)

### 7. AWS Security Group Configuration

![AWS Security Group](screenshots/07-security-group.webp)

## Skills Demonstrated

- AWS EC2 instance management
- Ubuntu Linux administration
- SSH remote server connectivity
- Nginx installation and configuration
- Static website deployment
- AWS Security Group configuration
- HTTP connectivity testing using curl
- Git and GitHub version control

## Key Learning Outcomes

- Learned how to launch and access an AWS EC2 instance.
- Learned Linux server administration using SSH.
- Installed and configured Nginx as a web server.
- Deployed static website files on a cloud server.
- Understood how HTTP requests reach EC2 through AWS Security Groups.
- Verified application availability using curl and browser testing.
- Managed project source code using Git and GitHub.

## Future Improvements

- Configure HTTPS using SSL/TLS.
- Automate deployment using GitHub Actions.
- Configure a custom domain name.
- Implement Nginx access and error log monitoring.
- Explore server health monitoring and availability checks.

## Author

**Ashwanth C**

- GitHub: [AshwanthC69](https://github.com/AshwanthC69)
- LinkedIn: [Ashwanth C](https://www.linkedin.com/in/ashwanth-c-59439925a/)

---

*This project is part of my hands-on learning journey in AWS Cloud Computing, Linux Administration and DevOps.*
