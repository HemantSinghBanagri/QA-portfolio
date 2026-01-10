# Quick Start Guide

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**:
   ```bash
   cd qa-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Update Profile Information

Edit `lib/data/profile.ts`:
```typescript
export const profile: Profile = {
  name: "Your Name",
  title: "Your Title",
  // ... update other fields
}
```

### Update Projects

Edit `lib/data/projects.ts` to add/remove projects:
```typescript
export const projects: Project[] = [
  {
    id: "project-1",
    name: "Project Name",
    domain: "Web3",
    // ... update project details
  }
]
```

### Update Skills

Edit `lib/data/skills.ts` to modify skill proficiency:
```typescript
export const skills: Skill[] = [
  { id: "skill-1", category: "Manual Testing", name: "Test Case Design", proficiency: 95 },
  // ... add more skills
]
```

### Change Colors

Edit `app/globals.css` to update the color scheme:
```css
:root {
  --primary: 221.2 83.2% 53.3%; /* Update primary color */
  --secondary: 210 40% 96.1%;   /* Update secondary color */
  /* ... */
}
```

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🚢 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click Deploy!

Or use Vercel CLI:
```bash
npm i -g vercel
vercel
```

## 📦 Project Structure

```
qa-portfolio/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── sections/    # Page sections
│   └── ui/          # Reusable UI components
├── lib/             # Utilities and data
│   └── data/        # Mock data files
└── public/          # Static assets (if needed)
```

## 🎨 Key Features

- ✅ Fully responsive design
- ✅ Smooth animations with Framer Motion
- ✅ Interactive filtering and expandable sections
- ✅ Optimized for performance
- ✅ SEO-friendly metadata
- ✅ TypeScript for type safety

## 🐛 Troubleshooting

### Build Errors

If you encounter build errors:
1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Run `npm run build`

### Port Already in Use

If port 3000 is already in use:
```bash
npm run dev -- -p 3001
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Shadcn/UI Components](https://ui.shadcn.com/)

---

**Ready to showcase your QA portfolio!** 🎉

