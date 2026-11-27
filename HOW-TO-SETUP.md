# How to set up this invitation for a new couple

## 1. Edit the wedding details
Open **`src/config.js`**. It's the only file you need to edit.
Fill in the names, initials, date/time, venue, address and Google Maps link.

⚠️ `dateTimeISO` drives the countdown. Make sure it matches the time you write in
`timeAr` / `timeEn`, and use the correct timezone (Egypt `+02:00`, Kuwait `+03:00`).

## 2. Replace the photos and song (in `public/`)
| File | Where it shows | Must change? |
|---|---|---|
| `public/img/main.jpeg` | Big portrait at the top | **Yes**: it's the original couple's childhood photo |
| `public/img/form.jpeg` | Next to the guestbook form | Optional |
| `public/img/photo-2/3/4/6.jpg` | Rings, hands, hall, invitation card | Optional (generic photos) |
| `public/audio/song.mp3` | Background music | Optional |

Keep the **same file names** when you replace them.

## 3. Create a NEW Supabase project (one per couple)
Each couple needs its own project so their guestbook wishes stay separate.

1. Go to https://supabase.com → **New project** (free plan is fine).
2. Open **SQL Editor** → **New query** → paste everything from `supabase-setup.sql` → **Run**.
3. Go to **Project Settings → API** (or **Connect**) and copy:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - **anon / publishable key**

## 4. Add the Supabase keys
Copy `.env.example` to a new file named **`.env`** and fill it in:
```
VITE_SUPABASE_URL=https://abcdxyz.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```
If you deploy on **Vercel / Netlify**, add these same two values in the site's
**Environment Variables** settings instead (the `.env` file is not uploaded to GitHub).

## 5. Run / deploy
```
npm install
npm run dev      # preview at http://localhost:3000
npm run build    # production build in /dist
```
To publish: push the folder to its own GitHub repo, then import it in Vercel or Netlify
(Build command: `npm run build`, Output folder: `dist`).
