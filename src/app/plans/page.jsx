"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FiCheck,
  FiBriefcase,
  FiUsers,
  FiZap,
  FiArrowRight,
} from "react-icons/fi";
import { FaCrown } from "react-icons/fa";

const jobSeekerPlans = [
  {
    name: "Free",
    id: "seeker_free",
    price: "$0",
    duration: "/forever",
    description: "Get started with your job search.",
    icon: FiBriefcase,
    features: [
      "Browse & save up to 10 jobs",
      "Apply up to 3 jobs per month",
      "Basic profile",
      "Email alerts",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    id: "seeker_pro",
    price: "$19",
    duration: "/month",
    description: "Take your job search to the next level.",
    icon: FiZap,
    features: [
      "Apply up to 30 jobs per month",
      "Unlimited saved jobs",
      "Application tracking",
      "Salary insights",
    ],
    buttonText: "Choose Pro",
    popular: true,
  },
  {
    name: "Premium",
    id: "seeker_premium",
    price: "$39",
    duration: "/month",
    description: "Unlock the ultimate job searching experience.",
    icon: FaCrown,
    features: [
      "Everything in Pro",
      "Unlimited applications",
      "Profile boost to recruiters",
      "Early access to new jobs",
      "Priority support",
    ],
    buttonText: "Choose Premium",
    popular: false,
  },
];

const recruiterPlans = [
  {
    name: "Free",
    id: "recruiter_free",
    price: "$0",
    duration: "/forever",
    description: "Start hiring with essential tools.",
    icon: FiBriefcase,
    features: [
      "Up to 3 active job posts",
      "Basic applicant management",
      "Standard listing visibility",
      "Great for a company's first year of hiring",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    id: "recruiter_growth",
    price: "$49",
    duration: "/month",
    description: "Grow your team with smarter hiring tools.",
    icon: FiZap,
    features: [
      "Up to 10 active job posts",
      "Applicant tracking",
      "Basic analytics",
      "Email support",
    ],
    buttonText: "Choose Growth",
    popular: true,
  },
  {
    name: "Enterprise",
    id: "recruiter_enterprise",
    price: "$149",
    duration: "/month",
    description: "Advanced hiring solutions for growing teams.",
    icon: FaCrown,
    features: [
      "Up to 50 active job posts",
      "Advanced analytics dashboard",
      "Featured job listings",
      "Team collaboration",
      "Custom branding",
      "Priority support",
    ],
    buttonText: "Choose Enterprise",
    popular: false,
  },
];

const PlanPage = () => {
  const [activeTab, setActiveTab] = useState("seeker");

  const plans = activeTab === "seeker" ? jobSeekerPlans : recruiterPlans;

  return (
    <div className="min-h-screen bg-[#09090b] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 bg-blue-500/10 px-4 py-2 rounded-full mb-5">
            <FiZap />
            Simple & Transparent Pricing
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Choose the Right Plan for{" "}
            <span className="text-blue-500">Your Growth</span>
          </h1>

          <p className="text-zinc-400 mt-4 leading-relaxed">
            Whether you are looking for your dream job or building a great team,
            we have the right plan for you.
          </p>
        </div>

        {/* Role Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1.5 gap-1">
            <button
              onClick={() => setActiveTab("seeker")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
                activeTab === "seeker"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FiUsers />
              For Job Seekers
            </button>

            <button
              onClick={() => setActiveTab("recruiter")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
                activeTab === "recruiter"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <FiBriefcase />
              For Recruiters
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col bg-zinc-900 border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "border-blue-500 shadow-xl shadow-blue-500/10"
                    : "border-zinc-800 hover:border-zinc-600"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                    plan.popular
                      ? "bg-blue-500/15 text-blue-400"
                      : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  <Icon size={24} />
                </div>

                {/* Plan Info */}
                <h2 className="text-xl font-bold">{plan.name}</h2>

                <p className="text-sm text-zinc-400 mt-2 min-h-10">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="flex items-end gap-1 mt-6 mb-6">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>

                  <span className="text-sm text-zinc-500 mb-1">
                    {plan.duration}
                  </span>
                </div>

                {/* CTA */}
                <form action="/api/checkout_sessions" method="POST">
                  <input type="hidden" name="plan_id" value={plan.id} />
                  <section>
                    <button
                      type="submit"
                      role="link"
                      className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                        plan.popular
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
                      }`}
                    >
                      Checkout
                    </button>
                  </section>
                </form>

                {/* Features */}
                <div className="border-t border-zinc-800 mt-7 pt-6 flex-1">
                  <h3 className="text-sm font-semibold mb-5">
                    What is included:
                  </h3>

                  <ul className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <FiCheck className="text-emerald-400" size={13} />
                        </span>

                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-zinc-500">
            Need help choosing a plan?{" "}
            <Link
              href="/contact"
              className="text-blue-400 hover:text-blue-300 font-medium"
            >
              Contact our team
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlanPage;
