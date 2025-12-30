# Next.js AWS Amplify Sample App

A production-ready Next.js 14 application configured for AWS Amplify deployment, featuring TypeScript, Tailwind CSS, and essential MVP development tools.

## 🚀 Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **ESLint** for code quality
- **AWS Amplify** ready configuration
- **Two Pages**: Home and Features
- **Responsive Design** for all devices

## 📋 Prerequisites

- Node.js 18.x or later
- npm or yarn
- AWS Account (for Amplify deployment)

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## ☁️ AWS Amplify Deployment

### Option 1: Deploy via AWS Amplify Console

1. **Push to Git Repository:**
   - Push this code to GitHub, GitLab, or Bitbucket

2. **Connect to Amplify:**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
   - Click "New app" → "Host web app"
   - Connect your repository

3. **Configure Build Settings:**
   - Amplify will auto-detect the `amplify.yml` configuration
   - Review and confirm build settings

4. **Deploy:**
   - Click "Save and deploy"
   - Wait for the build to complete

### Option 2: Deploy via Amplify CLI

1. **Install Amplify CLI:**
   ```bash
   npm install -g @aws-amplify/cli
   ```

2. **Initialize Amplify:**
   ```bash
   amplify init
   ```

3. **Add Hosting:**
   ```bash
   amplify add hosting
   ```

4. **Publish:**
   ```bash
   amplify publish
   ```

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── features/
│   │   └── page.tsx        # Features page
│   └── globals.css         # Global styles
├── amplify.yml             # Amplify build configuration
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Customization

- **Colors**: Edit `tailwind.config.js` to customize the color scheme
- **Pages**: Add new pages in the `app/` directory
- **Components**: Create reusable components in a `components/` directory
- **Styling**: Modify `app/globals.css` for global styles

## 🔧 MVP Tools Included

- ✅ TypeScript for type safety
- ✅ ESLint for code quality
- ✅ Tailwind CSS for styling
- ✅ Next.js App Router
- ✅ AWS Amplify configuration
- ✅ Production build optimization

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📄 License

This project is open source and available under the MIT License.

