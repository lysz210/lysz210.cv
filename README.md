# Lysz210 CV - Microfrontend

Microfrontend hosting the Curriculum Vitae view for the **Lysz210** ecosystem.

## Architecture & Deployment

- **Bundling:** Rsbuild with Module Federation
- **Hosting:** Deployed to AWS S3 as a remote entry
- **Data Source:** Consumes the `lysz210.profile` Module Federation remote at runtime for localization data, compiled CV PDFs, and social icons.

## Exposed Modules

- **CV Page:** A ready-to-mount CV view component rendered dynamically using the consumed `lysz210.profile` assets.
