# 🎓 Md. Arshad Ali — Academic Portfolio

### Professional Academic Portfolio Website

A modern, responsive, and professionally designed academic portfolio website dedicated to Md. Arshad Ali, showcasing his professional identity, academic background, achievements, educational philosophy, and contact information.

---

## 📌 Project Overview

This project aims to establish a professional digital presence through a clean, accessible, and user-friendly academic portfolio.

The website is developed using HTML5, CSS3, and vanilla JavaScript without requiring any backend, framework, or build process.

## ✨ Key Features

- Modern and professional user interface
- Responsive design for desktop, tablet, and mobile
- Light and dark mode support
- Professional biography and academic profile
- Mission, vision, and educational philosophy
- Academic and professional achievements
- Certificate display support
- Downloadable curriculum vitae (CV)
- Centralized configuration system
- WhatsApp and email integration
- Contact form integration support
- SEO and social media metadata
- Print-friendly page layouts
- Easy customization and deployment

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactivity and configuration |
| Google Fonts | Typography |
| JSON-LD | Structured data and SEO |
| GitHub | Source code management |
| Netlify | Supported hosting platform |

## 🚀 Getting Started

No additional software, dependencies, or installation process is required.

1. Download or clone the repository.
2. Extract the project files if downloaded as a ZIP.
3. Open the project folder.
4. Launch `index.html` in any modern web browser.

An internet connection is required to load Google Fonts. System fonts are used automatically when offline.

### Profile Photograph

Save the profile photograph at:

`assets/images/Arshad.jpg`

Recommended resolution: **800 × 1000 pixels**

### Contact Information

Update the `email` and `youtube` values in the configuration file.

These options remain unavailable until valid information is provided.

### Curriculum Vitae

Upload the CV to:

`assets/documents/cv.pdf`

Update the `cv` value in the configuration file to enable the CV download button on the About page.

### Certificates and Achievements

Certificate images should be stored in:

`assets/images/certificates/`

Update the corresponding `image` or `link` values under the `certificates` configuration.

To add a new achievement, duplicate an existing achievement card in `achievements.html` and assign a unique certificate key.

### Theme and Typography

Customize the website's appearance through:

`assets/css/style.css`

The CSS variables control the primary colours, background colours, typography, and other visual elements.

Dark mode colours are managed under `[data-theme=dark]`.

To change the Google Font, update the corresponding font link in each HTML page.

## 📂 Important Project Files

| File or Directory | Description |
|---|---|
| `index.html` | Main landing page |
| `achievements.html` | Academic and professional achievements |
| `assets/css/style.css` | Website styling and themes |
| `assets/js/config.js` | Centralized configuration |
| `assets/images/` | Profile and website images |
| `assets/images/certificates/` | Certificate images |
| `assets/documents/` | CV and supporting documents |
| `README.md` | Project documentation |

## 📬 Contact Form Integration

The website supports multiple communication methods.

### Default Method

Prepares a WhatsApp or email message that visitors can review and send manually.

### Formspree

Create a Formspree form and add its endpoint to the `formspree` configuration value.

### Netlify Forms

- Enable form detection in Netlify.
- Set `netlifyForms: true`.
- Keep the `formspree` value empty.
- Redeploy the website and test the contact form.

## 🌐 Deployment

### GitHub Pages

1. Upload the project files to a GitHub repository.
2. Navigate to **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose the `main` branch and root directory.
5. Save the configuration.

### Netlify

1. Create a new site from the Netlify dashboard.
2. Connect the GitHub repository or manually upload the project folder.
3. Leave the build command empty.
4. Set the publish directory to the project root.
5. Deploy the website.

## 🔍 SEO and Social Media Optimization

The website includes support for:

- Page-specific titles and descriptions
- Open Graph metadata
- Twitter Card metadata
- JSON-LD structured data
- Descriptive image alternative text

After deployment, update the `og:image` and `twitter:image` values with the complete URL of the social preview image.

For permanent changes to profile information, also review the HTML metadata, structured data, image descriptions, and fallback content.

## 🖨️ Print and PDF Support

The website supports print-friendly layouts. Visitors can use their browser's print function to print a page or save it as a PDF document.

## 🔮 Future Development Opportunities

- Academic research and publications
- Professional photo gallery
- Educational resources
- Academic blog
- Teaching materials
- Additional language support

## 📝 Content Disclaimer

The biography, mission, vision, educational philosophy, interests, and professional values currently included in this project are preliminary drafts and are subject to review and approval by Md. Arshad Ali before official publication.

## 👨‍💻 Development & Maintenance

**Project:** Md. Arshad Ali — Academic Portfolio

**Category:** Educational & Professional Portfolio

**Architecture:** Static Frontend Website

**Repository:** Shahriar004/arshad-ali

---

### Education • Knowledge • Excellence • Professionalism

*Designed to represent academic identity, professional excellence, and a commitment to education through a modern digital platform.*
