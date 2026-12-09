# Assessment Report – Hands-on Assignment 4: DevOps & Deploy

## Name
Sarabojan Muthunathan

## Project Title
Service Status Dashboard with CI/CD Pipeline

## Objective

The objective of this assignment was to develop a Service Status Dashboard, implement a CI/CD pipeline using GitHub Actions, and deploy the application using GitHub Pages. The assignment also demonstrated how automated validation can prevent faulty releases from being deployed.

---

## Technologies Used

- HTML
- CSS
- JavaScript
- Git
- GitHub
- GitHub Actions
- GitHub Pages
- Visual Studio Code

---

## Project Overview

The Service Status Dashboard displays the operational status of various services and allows users to submit incident reports through a simple web interface.

Features implemented:

- Service status dashboard
- Status filtering
- Incident reporting form
- Responsive design
- Automated CI/CD workflow
- GitHub Pages deployment

---

# Run 1: Baseline Dashboard Deployment

## Tasks Performed

- Created the website using HTML, CSS, and JavaScript.
- Configured GitHub repository.
- Created GitHub Actions workflow.
- Pushed code to the main branch.
- Successfully deployed the website.

## Result

The workflow completed successfully and the website was deployed through GitHub Pages.

Status: ✅ Success

---

# Run 2: Blocked Release

## Tasks Performed

To simulate a deployment failure, the form ID was intentionally modified:

From:

```html
<form id="incident-form">
```

To:

```html
<form id="incident-preview">
```

The GitHub Actions workflow validates the existence of:

```html
id="incident-form"
```

Since the required ID was missing, the validation step failed.

## Result

The deployment was blocked by the CI/CD pipeline.

Status: ❌ Failed (Expected)

Purpose:
Demonstrated automated quality checks preventing invalid changes from being deployed.

---

# Run 3: Release v2 Deployment

## Tasks Performed

The validation issue was fixed and additional improvements were implemented.

Changes made:

- Restored form ID to `incident-form`
- Updated release version from v1 to v2
- Changed Payments API status from Degraded to Operational
- Updated dashboard statistics

### Updated Service Counts

| Status | Count |
|----------|----------|
| Operational | 2 |
| Degraded | 0 |
| Outage | 1 |

## Result

The workflow executed successfully and the updated website was deployed.

Status: ✅ Success

---

# CI/CD Workflow Validation

The GitHub Actions workflow performs:

1. Repository checkout
2. HTML file validation
3. CSS file validation
4. JavaScript file validation
5. Form ID verification
6. JavaScript syntax checking
7. Deployment artifact generation
8. GitHub Pages deployment

---

# Benefits of CI/CD

- Automated validation
- Faster deployment process
- Reduced deployment risk
- Early error detection
- Improved code quality
- Reliable software delivery

---

# Conclusion

This assignment successfully demonstrated the implementation of a DevOps workflow using GitHub Actions and GitHub Pages. The website was deployed successfully, validation failures were handled correctly, and changes were released through an automated CI/CD pipeline. The assignment provided valuable hands-on experience with version control, continuous integration, continuous deployment, and release management.

## Final Status

✅ Assignment Completed Successfully