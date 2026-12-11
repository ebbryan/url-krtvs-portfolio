# Video Editor Portfolio (Next.js + Tailwind + shadcn/ui + Firebase)

## 1. Install
```bash
npm install
npx shadcn@latest add accordion toggle-group input textarea button
cp .env.local.example .env.local   # then fill it in
npm run dev
```
Without Firebase keys the site still runs with placeholder work.

## 2. Firebase console
1. **Authentication** > Get started > enable **Google**. Add your domain later under Settings > Authorized domains.
2. **Firestore** > Rules: paste `firestore.rules`, replace both emails, Publish.
3. **Storage (optional, Blaze plan only)**: skip it on the free plan and use Google Drive links. If you do enable it, paste `storage.rules`, replace the email, Publish, and set `NEXT_PUBLIC_USE_STORAGE=true`.
4. **Email on each inquiry**: Extensions > install **Trigger Email from Firestore**.
   - Email documents collection: `inquiries`
   - SMTP connection URI: e.g. `smtps://you@gmail.com:APP_PASSWORD@smtp.gmail.com:465` (create a Google App Password; your account needs 2-Step Verification)
   - Default FROM address: your email
5. The first time you load reels, Firestore may ask for an index in the browser console. Click the link it shows.

## 3. Using it
- Go to **/admin**, sign in with your admin Google account.
- Add reels by pasting a Google Drive / YouTube / Vimeo / Instagram / TikTok link (or uploading, if Storage is on).
- Google Drive: right-click the file > Share > General access: **Anyone with the link**, then copy the link.
- New work shows on the home page within about a minute (`revalidate = 60` in `app/page.tsx`).
- Inquiries show in /admin and arrive in your inbox.

## Files
- `lib/firebase.ts` setup · `lib/content.ts` loads work · `lib/video.ts` link-to-embed
- `components/video-player.tsx` plays uploads and embeds
- `app/admin/page.tsx` admin page · `firestore.rules`, `storage.rules`
