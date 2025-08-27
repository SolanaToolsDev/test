# 🔌 Buttplug CTO Website

A fun, satirical, and degen-friendly website for the Buttplug Community Takeover (CTO) project. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎭 The Story

Fartcoin's dev rugged Buttplug, but the community took it over. Now it's a movement. **The plug stays in.**

## ✨ Features

- **Modern Design**: Dark theme with neon accents (fuchsia, pink, purple, cyan)
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **Interactive**: Smooth animations and hover effects
- **Community-Focused**: Governance, voting, and transparency features
- **Meme-Friendly**: Playful tone while maintaining professionalism

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd buttplug-cto
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
buttplug-cto/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Main landing page
│   ├── brand/
│   │   └── page.tsx         # Brand assets page
│   └── governance/
│       └── page.tsx         # Governance and voting page
├── tailwind.config.js       # Tailwind CSS configuration
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## 🎨 Design System

### Colors
- **Neon Fuchsia**: `#ff00ff` - Primary accent
- **Neon Pink**: `#ff1493` - Secondary accent  
- **Neon Purple**: `#8a2be2` - Tertiary accent
- **Neon Cyan**: `#00ffff` - Quaternary accent
- **Dark 900**: `#0a0a0a` - Background
- **Dark 800**: `#1a1a1a` - Secondary background
- **Dark 700**: `#2a2a2a` - Card background

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900

### Animations
- **Glow**: Pulsing neon glow effect
- **Float**: Gentle floating animation
- **Gradient**: Animated gradient text
- **Hover**: Scale and color transitions

## 📱 Pages

### Home Page (`/`)
- Hero section with main message
- Story of the rug and community takeover
- Manifesto with community values
- Tokenomics and contract information
- Roadmap with clear milestones
- Proofs and governance links
- FAQ section

### Brand Page (`/brand`)
- Downloadable logo assets
- Social media banners
- Marketing materials
- Usage guidelines

### Governance Page (`/governance`)
- Active proposals and voting
- Recent results
- Proofs and receipts
- Proposal submission form

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Pages

1. Create a new folder in `app/` for your page
2. Add a `page.tsx` file with your component
3. Export a default React component
4. The page will be available at `/{folder-name}`

### Styling

The project uses Tailwind CSS with custom configurations:
- Custom color palette in `tailwind.config.js`
- Custom animations and keyframes
- Component classes in `globals.css`

## 🔧 Customization

### Updating Content

- **Main page**: Edit `app/page.tsx`
- **Brand page**: Edit `app/brand/page.tsx`
- **Governance page**: Edit `app/governance/page.tsx`

### Updating Colors

Modify the `colors` section in `tailwind.config.js`:

```javascript
colors: {
  neon: {
    fuchsia: '#ff00ff',
    pink: '#ff1493',
    purple: '#8a2be2',
    cyan: '#00ffff',
  },
  // ... other colors
}
```

### Adding New Sections

1. Create your component
2. Use the existing design patterns (cards, gradients, neon borders)
3. Add appropriate spacing and responsive classes
4. Test on different screen sizes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- **Website**: [Coming Soon]
- **Telegram**: [Coming Soon]
- **Twitter**: [Coming Soon]
- **Dexscreener**: [Coming Soon]

---

**Remember: The plug stays in! 🔌**

