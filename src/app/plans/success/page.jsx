import { redirect } from "next/navigation";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import {
  FiCheck,
  FiCheckCircle,
  FiArrowRight,
  FiHome,
  FiMail,
  FiShield,
} from "react-icons/fi";
import { createSubscription } from "@/lib/actions/subscriptions";

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error("Please provide a valid session_id");
  }

  const { status, customer_details, payment_status, metadata } =
    await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items", "payment_intent"],
    });

  if (status === "open") {
    return redirect("/");
  }

  if (status !== "complete" || payment_status !== "paid") {
    return redirect("/plan");
  }

  const customerEmail = customer_details?.email;

  //send data of user and plan into database
  const subsInfo = {
    email: customerEmail,
    planId: metadata.planId,
  };

  //update the user table about the new plan
  const result = await createSubscription(subsInfo);
  console.log(result);

  return (
    <main className="min-h-screen bg-[#09090b] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">
        {/* Success Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-10 text-center shadow-2xl">
          {/* Success Icon */}
          <div className="relative w-24 h-24 mx-auto mb-7">
            <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-pulse" />

            <div className="absolute inset-2 bg-emerald-500/15 rounded-full flex items-center justify-center">
              <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <FiCheck size={32} className="text-white" />
              </div>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-7">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 text-xs font-semibold px-4 py-2 rounded-full mb-5">
              <FiCheckCircle />
              PAYMENT SUCCESSFUL
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Thank You for Your Purchase!
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base mt-3 leading-relaxed">
              Your payment has been successfully processed. Welcome to the next
              level of your HirePulse experience!
            </p>
          </div>

          {/* Email Confirmation */}
          <div className="bg-zinc-800/70 border border-zinc-700 rounded-2xl p-5 mb-7 text-left">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                <FiMail className="text-blue-400 text-xl" />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-white">
                  Confirmation Email
                </h3>

                <p className="text-sm text-zinc-400 mt-1">
                  A payment confirmation will be sent to:
                </p>

                <p className="text-blue-400 text-sm font-medium mt-2 break-all">
                  {customerEmail || "Your registered email address"}
                </p>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 mb-8">
            <FiShield className="text-emerald-400" />
            Your payment was securely processed by Stripe.
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all"
            >
              <FiHome />
              Go to Homepage
            </Link>

            <Link
              href="/jobs"
              className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Browse Jobs
              <FiArrowRight />
            </Link>
          </div>
        </div>

        {/* Support */}
        <p className="text-center text-sm text-zinc-500 mt-6">
          Need help? Contact us at{" "}
          <a
            href="mailto:support@hirepulse.com"
            className="text-blue-400 hover:text-blue-300 transition"
          >
            support@hirepulse.com
          </a>
        </p>

        {/* Branding */}
        <p className="text-center text-xs text-zinc-600 mt-5">
          © {new Date().getFullYear()} HirePulse. All rights reserved.
        </p>
      </div>
    </main>
  );
}
