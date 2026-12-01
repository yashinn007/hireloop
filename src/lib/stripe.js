import "server-only";

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLAN_PRICE_ID = {
  seeker_pro: "price_1UhnUCAUnehn6BjK38nfW0FF",
  seeker_premium: "price_1Uhr13AUnehn6BjKXdYyf6du",
  recruiter_growth: "price_1Uhr2AAUnehn6BjKk1ARuZi5",
  recruiter_enterprise: "price_1Uhr32AUnehn6BjKkHRGogVt",
};
