# Glass Portfolio

A glassmorphism portfolio site. It is plain HTML, CSS and JS: there is no build step, nothing to install and no monthly cost.

```
index.html   page structure (rarely needs editing)
style.css    design: colours, glass, animations
script.js    behaviour (no need to edit)
data.js      ✏️ ALL YOUR CONTENT — edit this one
assets/      put your photo, résumé PDF and project screenshots here
```

## Edit your content

Open `data.js` and change the text: name, roles, tagline, socials, skills, projects and experience.

- **Photo:** add `assets/me.jpg`, then set `photo: "assets/me.jpg"`.
- **Résumé:** add `assets/resume.pdf`, then set `resume: "assets/resume.pdf"`.
- **Project screenshots:** set `image: "assets/project1.jpg"`. If you leave it as `""`, the site draws a glass cover for you.
- **Add a project:** copy one `{ ... },` block inside `projects` and edit it.
- **Accent colours:** in `style.css`, change `--a1`, `--a2` and `--a3` at the top.

To preview the site on your computer, double-click `index.html`.

## Deploy for free with GitHub Pages (about 5 minutes)

1. Create a free account at https://github.com.
2. Click **New repository** and name it `<your-username>.github.io`, so your site URL will be `https://<your-username>.github.io`. Make it **Public**.
3. On the new repository page, click **uploading an existing file**. Drag in all the files (and the `assets` folder), then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main**, and folder to **/ (root)**. Click **Save**.
5. After about a minute, your site is live at `https://<your-username>.github.io`.

### Editing later, from any device

On github.com, open your repository, click `data.js`, then click the ✏️ pencil icon. Make your changes and click **Commit changes**. The live site updates within a minute. This works from a phone too.

### Alternatives (also free)

- **Netlify** (https://app.netlify.com/drop): drag the folder onto the page. Linking it to your GitHub repo makes it update every time you commit.
- **Vercel** or **Cloudflare Pages**: import the GitHub repo. No settings needed, since it's a static site.
- **Custom domain:** all of the above support adding your own domain for free. You only pay for the domain itself.

## Contact form

The form opens the visitor's email app with the message filled in, so it needs no server. If you'd rather receive messages straight to your inbox without that step, sign up at https://formspree.io (free tier) and change the form's submit handler in `script.js` to post to your Formspree endpoint.
