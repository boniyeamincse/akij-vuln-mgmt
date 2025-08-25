# Maintenance Guide

This guide provides instructions on how to maintain the Akij Group Vulnerability Management system static site.

## Updating Links

The links for the Openvus and Acunetix tiles are located in the `dashboard.html` file. To update them, open the file and find the following lines:

```html
<article class="tile" tabindex="0" role="link" data-href="https://192.168.230.130:9392/">
```

and

```html
<article class="tile" tabindex="0" role="link" data-href="https://192.168.230.130:3443/app/login">
```

Update the `data-href` attribute with the new URL.

## Changing the Password

The password for the login page is located in the `assets/js/main.js` file. To change it, open the file and find the following line:

```javascript
const RIGHT_PASSWORD = "Akij@2025"; // TODO: change this
```

Update the value of the `RIGHT_PASSWORD` variable with the new password.

## Modifying Content

The content of the pages can be modified by editing the `index.html` and `dashboard.html` files.

- `index.html`: Contains the content for the login page.
- `dashboard.html`: Contains the content for the dashboard page.

## Styling

The styles for the pages are located in the `assets/css/style.css` file. To modify the styles, edit this file.
