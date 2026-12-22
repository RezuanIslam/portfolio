# rezuanislam.com: setup guide (Netlify)

## 1. Put the code on GitHub
1. Create a free account at github.com, then a **private** repo named `rezuan-portfolio` (no README).
2. Unzip this folder. In `public/admin/config.yml` change `YOUR-GITHUB-USERNAME` to your GitHub username.
3. In a terminal inside the folder:
       git init && git add . && git commit -m "First version"
       git branch -M main
       git remote add origin https://github.com/YOUR-USERNAME/rezuan-portfolio.git
       git push -u origin main

## 2. Deploy on Netlify
1. Sign up at netlify.com with GitHub. Add new site > Import an existing project > GitHub > pick `rezuan-portfolio`.
2. Settings are read from `netlify.toml` (build `npm run build`, publish `dist`). Click Deploy.
3. Open the `*.netlify.app` URL to check the site.

## 3. Connect rezuanislam.com
1. Site configuration > Domain management > Add a domain > `rezuanislam.com`.
2. Either let Netlify DNS take over (change nameservers at your registrar to the ones Netlify shows), or add the A/CNAME records Netlify lists.
3. Wait for DNS (minutes to a few hours). Then Domain management > HTTPS > Verify DNS > Provision certificate. Turn on "Force HTTPS".

## 4. Turn on the admin login
1. GitHub > Settings > Developer settings > OAuth Apps > New OAuth App.
   Homepage URL: `https://rezuanislam.com`. Authorization callback URL: `https://api.netlify.com/auth/done`.
2. Copy the Client ID and generate a Client Secret.
3. Netlify: Site configuration > Access & security > OAuth > Install provider > GitHub. Paste the ID and secret.
4. Open `https://rezuanislam.com/admin`, log in with GitHub. Only GitHub accounts with write access to the repo can edit.
   Turn on 2FA on that GitHub account.

## Adding content later
Open `/admin`. Each section has its own list (Projects, Publications, Achievements, Certifications, Skills, Volunteering,
Travel, Books, Timeline) plus Site settings for email, LinkedIn, HackerRank and other links. Saving commits to GitHub and
Netlify rebuilds in about a minute. Items marked Draft are hidden. Travel and the security and forensics projects start as
drafts: fill them in, untick Draft, save.

## Test locally first (optional)
    npm install
    npm run dev           # http://localhost:4321
    npx decap-server      # second terminal, then open /admin

## Security notes
`public/_headers` sets HSTS, a strict CSP (no inline scripts), frame blocking and more. The site is static, so there is no server to attack.
