# Ajay Bahadur Shrestha – Portfolio

Static portfolio site (HTML, CSS, JavaScript). No build step needed.

## Structure
```
index.html              Page content
css/style.css           Styles
js/main.js              Project pop-ups
assets/images/          Photos, screenshots, favicon
assets/                 Resume (.docx) and Hospital Management System (.zip)
projects/ecome/         Built Ecome Store (React), shown live in the Ecome pop-up
```

## Run locally
Use a local server (opening index.html directly will not load the Ecome demo):
```
python -m http.server 8000
```
Then open http://localhost:8000

## Deploy
Upload the whole folder to GitHub Pages, Netlify, Vercel or your own hosting
(e.g. ajaybahadurshrestha.com.np). Keep the folder structure unchanged.

## Update content
- Text, links, skills: edit `index.html`
- Colors and layout: edit `css/style.css`
- Resume: replace `assets/Ajay_Bahadur_Shrestha_Resume.docx` (keep the file name)
- Project images: replace files in `assets/images/` (keep the file names)
- Ecome source code: https://github.com/AjayBahadurShrestha/EcomeEzkari
- Hospital source code: https://github.com/AjayBahadurShrestha/Hospital_Management_System
