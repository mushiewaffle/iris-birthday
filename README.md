# 🎉 Iris's 25th Birthday Website

A beautiful, interactive birthday celebration website for Iris's 25th birthday in Santa Barbara, CA.

## Features

✨ **Stunning Design**

- Modern gradient backgrounds with animated floating shapes
- Smooth scroll animations and transitions
- Responsive design that works on all devices
- Beautiful color palette with purple, pink, and blue gradients

🎂 **Interactive Elements**

- Animated birthday cake with flickering candles
- "Blow out the candles" button with wish messages
- Interactive gallery with expandable images
- Birthday song player (using Web Audio API)
- Confetti animations
- Secret Easter egg (Konami code)

📱 **Sections**

- Hero section with animated title
- About section highlighting why 25 is special
- Interactive cake with candle-blowing animation
- Photo gallery with placeholder images
- Timeline of 25 years
- Fun interactive games and messages
- Closing wishes section

## How to Use

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
3. **Customize** the content as needed (see below)
4. **Deploy** to GitHub Pages or any static hosting

## Customization

### Add Your Own Photos

Replace the placeholder images in the gallery section with your own photos:

1. Create an `images/` folder in the project directory
2. Add your photos to this folder
3. Update the gallery items in `index.html` to reference your images

Example:

```html
<div class="gallery-item" onclick="expandImage(this)">
  <img
    src="images/your-photo.jpg"
    class="placeholder-image"
    alt="Description"
  />
  <p>Your Caption</p>
</div>
```

### Personalize the Content

- Edit the messages and wishes in `index.html`
- Change the color scheme in `styles.css` (update the `:root` CSS variables)
- Modify the timeline events to match Iris's milestones

### Update the Wishes

In the "Here's to You" section, customize the wishes list to be more personal.

## Deploying to GitHub Pages

1. Create a new repository on GitHub named `iris-birthday-website`
2. Push this code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Iris's birthday website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/iris-birthday-website.git
   git push -u origin main
   ```
3. Go to repository Settings → Pages
4. Select "Deploy from a branch" and choose `main` branch
5. Your site will be live at `https://YOUR_USERNAME.github.io/iris-birthday-website/`

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Features Breakdown

### Animations

- Letter-by-letter bounce animation on the title
- Floating background shapes
- Smooth scroll behavior
- Parallax effect on scroll
- Confetti animations
- Cake floating animation

### Interactive Features

- Blow out candles with sound effects
- Secret messages
- Birthday song player
- Confetti celebration
- Image gallery with modal expansion
- Konami code Easter egg

### Responsive Design

- Mobile-first approach
- Adapts beautifully to all screen sizes
- Touch-friendly buttons
- Optimized for both desktop and mobile viewing

## Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations and gradients
- **Vanilla JavaScript** - No dependencies required
- **Web Audio API** - For the birthday song

## Tips for the Best Experience

1. **Full Screen** - View in full screen for the best visual experience
2. **Sound On** - Enable sound to hear the birthday song
3. **Scroll Down** - Explore all sections by scrolling
4. **Click Around** - Try clicking on different elements for interactive surprises
5. **Mobile** - Works great on phones too!

## Customization Ideas

- Add a guestbook section where visitors can leave messages
- Include a countdown timer to her birthday
- Add more personal photos to the gallery
- Create a video message section
- Add a playlist of her favorite songs
  This website is created with love for Iris's 25th birthday. Feel free to use, modify, and share!- Include a "25 reasons why you're amazing" section

--

Happy Birthday! 🎉✨🎂
