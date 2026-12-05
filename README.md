# FundNest

**FundNest** is a crowdfunding platform where creators launch campaigns and supporters back them with credits. It has three roles (Supporter, Creator, Admin), campaign approval, credit purchases with Stripe, withdrawals and a notification system.

- **Live site:** https://YOUR-CLIENT.vercel.app
- **Server repository:** add your server repository link here

## Admin access
- **Admin email:** `ADD-YOUR-ADMIN-EMAIL`
- **Admin password:** `ADD-YOUR-ADMIN-PASSWORD`

## Key features
1. Register with name, email, profile picture (URL or imgBB upload), password and a role (Supporter or Creator); login with email/password or Google
2. Starting credits given once: Supporters 50, Creators 20
3. Secret access token (JWT) stored in the browser's local storage; every private API route is protected
4. Role-based dashboards for Supporter, Creator and Admin with a responsive sidebar
5. Home page with a Swiper hero slider, top funded campaigns, how it works, categories, animated impact numbers and testimonials (Framer Motion)
6. Explore campaigns with server-side search, category filter, sorting and pagination
7. Campaign details with progress bar, reward info and a contribution form (credits leave the supporter's balance immediately)
8. Creators approve or reject contributions; rejected contributions are refunded automatically
9. Creators add, update and delete campaigns; deleting refunds every supporter
10. Admin approves campaigns, manages users and campaigns, handles reports (suspend, delete, dismiss)
11. Buy credits with Stripe Checkout (100/$10, 300/$25, 800/$60, 1500/$110), verified on the server
12. Creator withdrawals (20 credits = $1, minimum 200 credits) paid out by the admin
13. Notification pop-up in the dashboard header for every important event
14. Reloading any private page keeps the user on that page (no redirect to login)
15. Loading skeletons, custom 404 and error pages, fully responsive

## NPM packages
`next`, `react`, `react-dom`, `swiper`, `framer-motion`, `react-toastify`, `react-icons`, `lucide-react`, `canvas-confetti`, `tailwindcss`

## Run locally
```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:3000
```
The API (separate repository) must be running at `NEXT_PUBLIC_API_URL`.
