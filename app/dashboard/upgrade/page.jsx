"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import clsx from "clsx";

function UpgradePage() {
  const [billing, setBilling] = useState("monthly"); // monthly | yearly
  const [selectedPlan, setSelectedPlan] = useState("free"); // free | pro

  const handlePlanClick = (plan) => {
    setSelectedPlan(plan);
  };

  const handlePayment = () => {
    // 🔗 PAYMENT GATEWAY WILL COME HERE
    console.log("Proceed with:", selectedPlan, billing);
  };

  return (
    <div className="py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">Upgrade</h2>
        <p className="text-gray-500 mt-2">
          Choose a plan that fits your interview preparation
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex justify-center mb-10">
        <div className="flex border rounded-full p-1">
          <button
            onClick={() => setBilling("monthly")}
            className={clsx(
              "px-4 py-1 rounded-full text-sm transition",
              billing === "monthly"
                ? "bg-primary text-white"
                : "text-gray-500"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling("yearly")}
            className={clsx(
              "px-4 py-1 rounded-full text-sm transition",
              billing === "yearly"
                ? "bg-primary text-white"
                : "text-gray-500"
            )}
          >
            Yearly (Save 20%)
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        {/* FREE PLAN */}
        <div
          onClick={() => handlePlanClick("free")}
          className={clsx(
            "cursor-pointer border rounded-xl p-8 transition-all",
            selectedPlan === "free"
              ? "border-primary shadow-md"
              : "hover:shadow-sm"
          )}
        >
          <h3 className="text-xl font-bold mb-1">Free</h3>
          <p className="text-gray-500 mb-5">For casual practice</p>

          <div className="text-3xl font-bold mb-6">
            $0
            <span className="text-base font-normal text-gray-500">
              / {billing === "monthly" ? "month" : "year"}
            </span>
          </div>

          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Limited mock interviews
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Basic AI feedback
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <X className="text-red-400 w-4 h-4" />
              Unlimited interviews
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-400">
              <X className="text-red-400 w-4 h-4" />
              Advanced analytics
            </li>
          </ul>

          <Button
            variant={selectedPlan === "free" ? "default" : "outline"}
            className="w-full"
            onClick={handlePayment}
          >
            Current Plan
          </Button>
        </div>

        {/* PRO PLAN */}
        <div
          onClick={() => handlePlanClick("pro")}
          className={clsx(
            "cursor-pointer border rounded-xl p-8 transition-all relative",
            selectedPlan === "pro"
              ? "border-primary shadow-lg"
              : "hover:shadow-sm"
          )}
        >
          <span className="absolute -top-3 right-6 bg-primary text-white text-xs px-3 py-1 rounded-full">
            Most Popular
          </span>

          <h3 className="text-xl font-bold mb-1">Pro</h3>
          <p className="text-gray-500 mb-5">
            For serious interview prep
          </p>

          <div className="text-3xl font-bold mb-6">
            {billing === "monthly" ? "$7.99" : "$79.99"}
            <span className="text-base font-normal text-gray-500">
              / {billing === "monthly" ? "month" : "year"}
            </span>
          </div>

          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Unlimited mock interviews
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Advanced AI feedback
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Performance analytics
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Check className="text-green-500 w-4 h-4" />
              Priority features
            </li>
          </ul>

          <Button className="w-full" onClick={handlePayment}>
            Get Started
          </Button>
        </div>

      </div>
    </div>
  );
}

export default UpgradePage;
