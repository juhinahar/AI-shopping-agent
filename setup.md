# Environment Setup Guide

## Required Environment Variables

Create a `.env.local` file in the root directory with the following:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_actual_api_key_here
```

## Getting Your Google Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Paste it in your `.env.local` file

## Testing the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000)

3. Try these example queries:
   - "Best camera phone under ₹30k"
   - "Compare Pixel 8a vs OnePlus 12R"
   - "Gaming phone with good battery life"

## Deployment to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add the environment variable in Vercel dashboard:
   - Variable name: `NEXT_PUBLIC_GEMINI_API_KEY`
   - Value: Your actual API key
4. Deploy!

## Troubleshooting

- **API Key Error**: Make sure your API key is correctly set in `.env.local`
- **Build Errors**: Run `npm run build` to check for build issues
- **Runtime Errors**: Check the browser console and terminal for error messages
