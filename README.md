# QA Portfolio - Sharmila S

A modern, production-ready Quality Assurance Engineer portfolio built with Next.js 14, TypeScript, and Tailwind CSS. This portfolio showcases 2.5 years of QA experience across Web3, FinTech, Wallet, and Admin Panel domains.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for professional, subtle animations
- **Responsive Design**: Mobile-first, fully responsive layout
- **Interactive Components**: Filterable projects, expandable sections, tabs, and timelines
- **Performance Optimized**: Code-splitting, dynamic imports, optimized images
- **Recruiter-Friendly**: Comprehensive showcase of QA skills, projects, and artifacts
- **Production Ready**: Ready to deploy on Vercel

## 📋 Sections

1. **Hero Section**: Professional introduction with CTA buttons
2. **Skills Dashboard**: Interactive skill cards with progress indicators
3. **Projects**: Filterable project cards with expandable details
4. **QA Artifacts**: Test cases, bug reports, test plans, RTM, and release sign-offs
5. **API Testing & Performance**: Postman collections and JMeter performance metrics
6. **Agile & Process**: Sprint lifecycle and Agile ceremonies participation
7. **Experience & Education**: Timeline layout for professional journey
8. **Contact & Footer**: Contact information and social links

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Shadcn/UI (Radix UI primitives)
- **Icons**: Lucide React
- **Data Fetching**: React Query (TanStack Query)
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory):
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

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 🚢 Deployment

This project is ready to deploy on **Vercel**:

1. Push your code to GitHub
2. Import the repository to Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 📁 Project Structure

```
qa-portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main homepage
│   └── providers.tsx        # React Query provider
├── components/
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── QAArtifactsSection.tsx
│   │   ├── APITestingSection.tsx
│   │   ├── AgileSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   ├── ui/                  # Reusable UI components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── progress.tsx
│   │   └── tabs.tsx
│   ├── Footer.tsx           # Footer component
│   └── Navigation.tsx       # Navigation bar
├── lib/
│   ├── data/                # Mock data
│   │   ├── agile.ts
│   │   ├── artifacts.ts
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   └── utils.ts             # Utility functions
├── public/                  # Static assets (if needed)
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 📄 Resume File

Add your resume PDF file to the `public` folder as `resume.pdf`:
```
public/
  └── resume.pdf
```

The "Download Resume" button in the Hero section will automatically link to this file.

## 🎨 Customization

### Update Profile Information

Edit `lib/data/profile.ts` to update:
- Name, title, summary
- Contact information (email, phone, LinkedIn)
- Experience details
- Education details

### Update Projects

Edit `lib/data/projects.ts` to:
- Add/remove projects
- Update project details
- Modify domains

### Update Skills

Edit `lib/data/skills.ts` to:
- Add/remove skills
- Update proficiency levels
- Modify categories

### Update Colors

Modify `app/globals.css` to change the color scheme:
- Update CSS variables in `:root` selector
- Adjust primary, secondary, and accent colors

## 📊 Performance

This portfolio is optimized for performance:
- Code splitting with Next.js dynamic imports
- Optimized images (when added)
- Minimal JavaScript bundle
- Lighthouse score target: >90

## 🔍 SEO

Metadata is configured in `app/layout.tsx`:
- Title: "Sharmila S - Quality Assurance Engineer Portfolio"
- Description: Comprehensive QA portfolio description
- Keywords: QA Engineer, Software Testing, etc.

## 📝 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Sharmila S**
- QA Engineer with 2.5 years of experience
- Email: sharmila.s@example.com
- LinkedIn: linkedin.com/in/sharmila-s-qa

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Shadcn/UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

**Ready to showcase your QA expertise!** 🎉

