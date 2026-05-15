# Vercel Deployment Guide

## Prerequisites
1. GitHub account
2. Vercel account (sign up at https://vercel.com)
3. MongoDB Atlas account (for production database)

## Step 1: Prepare MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a new cluster (or use existing)
3. Create a database user:
   - Go to Database Access
   - Add New Database User
   - Set username and password
   - Save credentials securely
4. Whitelist Vercel IPs:
   - Go to Network Access
   - Add IP Address
   - Select "Allow Access from Anywhere" (0.0.0.0/0)
   - Or add specific Vercel IPs
5. Get your connection string:
   - Go to Database → Connect
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `family-finance`

Example connection string:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/family-finance?retryWrites=true&w=majority
```

## Step 2: Push Code to GitHub

1. Initialize git (if not already done):
```bash
cd family-finance-app
git init
git add .
git commit -m "Initial commit - Family Finance App"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `family-finance-app`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

5. Add Environment Variables:
   Click "Environment Variables" and add:

   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/family-finance?retryWrites=true&w=majority
   
   JWT_ACCESS_SECRET=your-secure-random-string-min-32-characters-long
   
   JWT_REFRESH_SECRET=another-secure-random-string-min-32-characters-long
   
   NEXT_PUBLIC_API_URL=https://your-app-name.vercel.app
   ```

   **Important**: 
   - Generate strong random secrets for JWT keys (use a password generator)
   - Replace MongoDB connection string with your actual credentials
   - `NEXT_PUBLIC_API_URL` will be your Vercel app URL (you can update this after first deployment)

6. Click "Deploy"

### Option B: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
cd family-finance-app
vercel
```

4. Follow the prompts:
   - Set up and deploy? Yes
   - Which scope? Select your account
   - Link to existing project? No
   - Project name? (accept default or customize)
   - Directory? `./`
   - Override settings? No

5. Add environment variables:
```bash
vercel env add MONGODB_URI
vercel env add JWT_ACCESS_SECRET
vercel env add JWT_REFRESH_SECRET
vercel env add NEXT_PUBLIC_API_URL
```

6. Redeploy with environment variables:
```bash
vercel --prod
```

## Step 4: Post-Deployment Configuration

1. **Update API URL**:
   - After first deployment, you'll get a URL like `https://your-app.vercel.app`
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Update `NEXT_PUBLIC_API_URL` to your actual Vercel URL
   - Redeploy the project

2. **Test the Application**:
   - Visit your Vercel URL
   - Register a new account
   - Test login functionality
   - Add some test expenses
   - Verify all features work

3. **Custom Domain (Optional)**:
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/family-finance` |
| `JWT_ACCESS_SECRET` | Secret for access tokens (min 32 chars) | `your-random-secret-key-here` |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens (min 32 chars) | `another-random-secret-key` |
| `NEXT_PUBLIC_API_URL` | Your app's public URL | `https://your-app.vercel.app` |

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Run `npm run build` locally to test

### Database Connection Issues
- Verify MongoDB connection string is correct
- Check MongoDB Atlas network access settings
- Ensure database user has correct permissions

### Authentication Not Working
- Verify JWT secrets are set correctly
- Check that secrets are at least 32 characters
- Clear browser cookies and try again

### API Routes Failing
- Check environment variables are set
- Verify `NEXT_PUBLIC_API_URL` matches your Vercel URL
- Check Vercel function logs for errors

## Monitoring and Maintenance

1. **View Logs**:
   - Vercel Dashboard → Your Project → Deployments → Click deployment → View Function Logs

2. **Analytics**:
   - Enable Vercel Analytics in project settings
   - Monitor performance and usage

3. **Automatic Deployments**:
   - Every push to `main` branch triggers automatic deployment
   - Preview deployments for pull requests

## Security Checklist

- [ ] Strong JWT secrets (32+ characters)
- [ ] MongoDB connection string uses strong password
- [ ] Environment variables are set in Vercel (not in code)
- [ ] `.env` file is in `.gitignore`
- [ ] MongoDB network access is configured
- [ ] HTTPS is enabled (automatic with Vercel)

## Next Steps

1. Set up monitoring and alerts
2. Configure custom domain
3. Enable Vercel Analytics
4. Set up backup strategy for MongoDB
5. Document API endpoints
6. Add more features!

## Support

- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Next.js Docs: https://nextjs.org/docs

---

**Note**: Keep your environment variables and MongoDB credentials secure. Never commit them to version control.
