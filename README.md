# Project: Akij Group Vuranvle magamnent system (static site)

A simple static HTML/CSS/JS website with a password gate that redirects to a dashboard containing two tiles (Openvus and Acuntics). Clicking the tiles opens the respective web consoles on your LAN.

---

## File structure

```
akij-vuln-mgmt/
├─ index.html
├─ dashboard.html
├─ assets/
│  ├─ css/
│  │  └─ style.css
│  └─ js/
│     ├─ main.js
│     └─ dashboard.js
└─ assets/img/
   └─ akij-logo.svg   (optional placeholder)
├─ README.md
```

> **Default credentials (front-end only):** The password is set in `assets/js/main.js` as `Akij@2025`. Change this before deploying.

---

## index.html

(see file for full code)

Login page with project title, author details, and a password field. Correct password redirects to `dashboard.html`.

---

## dashboard.html

(see file for full code)

Dashboard with two clickable tiles:

* **Openvus** → `https://192.168.230.130:9392/`
* **Acuntics** → `https://192.168.230.130:3443/`

---

## assets/css/style.css

Custom dark theme styling, responsive design, and dashboard layout.

---

## assets/js/main.js

Handles password validation and redirection. Default password is `Akij@2025`. Change it before deployment.

---

## assets/js/dashboard.js

Makes dashboard tiles clickable and keyboard accessible.

---

## assets/img/akij-logo.svg

Placeholder SVG logo for branding.

---

## README.md

```markdown
# Akij Group Vulnerability Management System (Static Site)

This project is a **static front-end portal** for accessing internal vulnerability management dashboards (OpenVAS / Acunetix) at Akij Group.

## Features
- Password-protected landing page (client-side only)
- Dashboard with quick links to:
  - Openvus (Greenbone/OpenVAS)
  - Acuntics (Acunetix)
- Responsive dark theme UI

## File Structure
```

akij-vuln-mgmt/
├─ index.html          # Login page with password field
├─ dashboard.html      # Dashboard with two tiles
├─ assets/
│  ├─ css/style.css    # Styling
│  ├─ js/main.js       # Password gate logic
│  ├─ js/dashboard.js  # Dashboard tile redirection
│  └─ img/akij-logo.svg
└─ README.md

````

## Usage
1. Open `index.html` in a browser.
2. Enter the password (default: `Akij@2025`).
3. You will be redirected to the dashboard.
4. Click **Openvus** or **Acuntics** to open the respective consoles:
   - Openvus → [https://192.168.230.130:9392/](https://192.168.230.130:9392/)
   - Acuntics → [https://192.168.230.130:3443/](https://192.168.230.130:3443/)

## Deployment
You can serve the site using any static web server. Example with Python:
```bash
python3 -m http.server 8080
````

Then open `http://localhost:8080` in your browser.

## Notes

* **Authentication is client-side only.** Do not use this in production without adding a backend or reverse proxy authentication.
* Ensure your browsers trust the TLS certificates for the local resources (9392 and 3443 ports).
* Update the default password in `assets/js/main.js` before deployment.

## Author

* **Boni Yeamin**
* Cybersecurity Engineer, Akij Group
* 📧 [boni@akijgroup.co](mailto:boni@akijgroup.co)

```

---

## Notes
- **Redirect mapping:**
  - **Openvus →** `https://192.168.230.130:9392/`
  - **Acuntics →** `https://192.168.230.130:3443/`
- If your LAN uses self‑signed certificates, your browser may show a warning; proceed by trusting the certs.
- This is **not** secure authentication; for real auth, add a backend (e.g., Nginx auth, SSO, or an app server) and do not expose the password in client code.

```
