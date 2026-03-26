# BCMS Free Deployment Guide (Vercel + Render)

This guide helps you deploy your project so it works on phones, laptops, and other PCs using public links (no localhost).

## 1. Readiness Check

Your system is mostly ready for hosting.

Already prepared in project:
- Client API base URL support via `VITE_API_BASE_URL`
- Render-ready server `start` script
- Dynamic CORS using `CORS_ORIGIN`
- SPA routing support for Vercel via `client/vercel.json`
- Env templates:
  - `client/.env.example`
  - `server/.env.example`

Before deployment, ensure:
- MongoDB Atlas database is available
- Strong JWT secret is set
- Correct CORS origin is added

## 2. Accounts You Need (Free)

Create free accounts:
- GitHub
- Vercel
- Render
- MongoDB Atlas

## 3. Push Project to GitHub

From project root:

```bash
git init
git add .
git commit -m "BCMS deploy ready"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

If repo already exists, just commit and push latest code.

## 4. Deploy Server on Render (Backend)

1. Open Render Dashboard.
2. Click `New +` -> `Web Service`.
3. Connect GitHub repo.
4. Select folder: `server`.
5. Configure:
   - Name: `bcms-server`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`

6. Add Environment Variables:
   - `PORT` = `5000`
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = `<your atlas uri>`
   - `JWT_SECRET` = `<strong-random-secret>`
   - `JWT_EXPIRE` = `7d`
   - `CORS_ORIGIN` = `http://localhost:5173,https://<your-vercel-domain>.vercel.app`

7. Deploy.
8. Save backend URL, e.g.:
   - `https://bcms-server.onrender.com`

Quick test in browser:
- `https://bcms-server.onrender.com/api/health`
- Should return JSON with `status: ok`.

## 5. Deploy Client on Vercel (Frontend)

1. Open Vercel Dashboard.
2. Click `Add New` -> `Project`.
3. Import same GitHub repo.
4. Set Root Directory to `client`.
5. Framework: Vite (auto-detected).
6. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://bcms-server.onrender.com`

7. Deploy.
8. You will get frontend URL, e.g.:
   - `https://bcms-client.vercel.app`

## 6. Final CORS Update (Important)

After client URL is final, update Render env:
- `CORS_ORIGIN = http://localhost:5173,https://bcms-client.vercel.app`

Then click Redeploy on Render.

## 7. Final Testing Checklist

Run these from your deployed frontend URL:
- Register citizen
- Login
- Submit application
- Track application
- Admin login
- Approve/reject application
- Create certificate
- View/download certificate PDF
- Verify certificate publicly

If all above works, project is fully demo-ready.

## 8. Shareable Links for Demo

Send these two links to maam/team:
- Frontend: `https://<your-client>.vercel.app`
- API health: `https://<your-server>.onrender.com/api/health`

## 9. Common Free-Tier Notes

- Render free server sleeps after inactivity; first request can take 20-60 seconds.
- For demo day, open backend health URL 1-2 minutes before presentation to wake server.

## 10. Troubleshooting

`Network Error` on frontend:
- Check `VITE_API_BASE_URL` in Vercel
- Check Render server is running

`CORS error`:
- Ensure exact Vercel URL is present in `CORS_ORIGIN`
- Redeploy Render after env change

`Invalid token` or login issues:
- Clear browser localStorage and login again
- Verify `JWT_SECRET` is set in Render

`Database connection error`:
- Recheck `MONGODB_URI`
- Ensure Atlas IP access includes `0.0.0.0/0` for demo

---

If you follow this file exactly, your localhost dependency is removed and app runs on any phone/laptop via public links.
