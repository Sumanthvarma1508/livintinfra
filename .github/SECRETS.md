# GitHub Secrets Setup Guide — EC2 Deployment

Go to: **GitHub repo → Settings → Secrets and variables → Actions → New repository secret**

---

## Required GitHub Secrets

| Secret | Value |
|---|---|
| `EC2_HOST` | Your EC2 public IP or domain e.g. `13.233.x.x` or `api.livintinfra.com` |
| `EC2_USER` | SSH username — usually `ubuntu` (Ubuntu AMI) or `ec2-user` (Amazon Linux) |
| `EC2_SSH_KEY` | Contents of your `.pem` private key file (paste the full text including `-----BEGIN...-----END`) |
| `REACT_APP_API_URL` | Your server URL e.g. `https://api.livintinfra.com` or `http://13.233.x.x:5000` |

---

## EC2 One-Time Setup

SSH into your EC2 instance and run these commands once:

```bash
# 1. Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Install PM2 (process manager for Node.js)
sudo npm install -g pm2
pm2 startup   # follow the printed command to enable auto-start on reboot

# 3. Install Nginx
sudo apt-get install -y nginx

# 4. Clone the repo
sudo mkdir -p /var/www/livintinfra
sudo chown ubuntu:ubuntu /var/www/livintinfra
cd /var/www/livintinfra
git clone https://github.com/livintinfra/livintinfra.git .

# 5. Create Nginx web root for React build
sudo mkdir -p /var/www/html/livintinfra

# 6. Create server .env
cp server/.env.example server/.env
nano server/.env   # fill in your real values

# 7. Start the server for the first time
cd server
npm ci --omit=dev
pm2 start index.js --name livintinfra-server
pm2 save
```

---

## Nginx Configuration

Create `/etc/nginx/sites-available/livintinfra`:

```nginx
server {
    listen 80;
    server_name livintinfra.com www.livintinfra.com;

    # React frontend
    root /var/www/html/livintinfra;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to Node.js server
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location /static/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable it:
```bash
sudo ln -s /etc/nginx/sites-available/livintinfra /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## Workflow Summary

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | Push to main/develop, PRs | Builds client, syntax-checks server |
| `deploy-client.yml` | Push to main (client/ changes) | Builds React, copies to EC2 Nginx root |
| `deploy-server.yml` | Push to main (server/ changes) | Pulls code on EC2, restarts PM2 |
| `pr-check.yml` | Pull requests to main | ESLint, build check, comments on PR |

---

## How to get your EC2_SSH_KEY

```bash
# On your local machine, print the .pem file contents:
cat ~/Downloads/your-key.pem
```

Copy the entire output (including `-----BEGIN RSA PRIVATE KEY-----` and `-----END RSA PRIVATE KEY-----`) and paste it as the `EC2_SSH_KEY` secret value.
