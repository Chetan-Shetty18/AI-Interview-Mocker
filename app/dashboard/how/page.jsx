"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Mic,
  Brain,
  BarChart3,
  Rocket,
} from "lucide-react";
import { useRouter } from "next/navigation";

function HowItWorksPage() {
  const router = useRouter();

  const handleStartInterview = () => {
    router.push("/dashboard");
  };
  return (
    <div className="py-10">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">How It Works</h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Practice for interviews with AI-powered mock interviews and feedback.
        </p>
      </div>

      {/* Steps */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Step 1 */}
        <div className="border rounded-xl p-8 bg-white hover:shadow-md transition">
          <div className="flex items-center gap-4 mb-4">
            <FileText className="text-primary w-7 h-7" />
            <h3 className="text-xl font-bold">1. Create Interview</h3>
          </div>
          <p className="text-gray-500 text-sm">
            Choose your job role and experience level.
            AI generates relevant interview questions.
          </p>
        </div>

        {/* Step 2 */}
        <div className="border rounded-xl p-8 bg-white hover:shadow-md transition">
          <div className="flex items-center gap-4 mb-4">
            <Mic className="text-primary w-7 h-7" />
            <h3 className="text-xl font-bold">2. Answer with Voice</h3>
          </div>
          <p className="text-gray-500 text-sm">
            Answer questions using your microphone in a mock interview setting.
          </p>
        </div>

        {/* Step 3 */}
        <div className="border rounded-xl p-8 bg-white hover:shadow-md transition">
          <div className="flex items-center gap-4 mb-4">
            <Brain className="text-primary w-7 h-7" />
            <h3 className="text-xl font-bold">3. AI Evaluation</h3>
          </div>
          <p className="text-gray-500 text-sm">
            AI evaluates your answer for clarity, correctness, and structure.
          </p>
        </div>

        {/* Step 4 */}
        <div className="border rounded-xl p-8 bg-white hover:shadow-md transition">
          <div className="flex items-center gap-4 mb-4">
            <BarChart3 className="text-primary w-7 h-7" />
            <h3 className="text-xl font-bold">4. Get Feedback</h3>
          </div>
          <p className="text-gray-500 text-sm">
            Get ratings, strengths, and suggestions after each interview.
          </p>
        </div>

        {/* Step 5 */}
        <div className="border rounded-xl p-8 bg-white hover:shadow-md transition">
          <div className="flex items-center gap-4 mb-4">
            <Rocket className="text-primary w-7 h-7" />
            <h3 className="text-xl font-bold">5. Improve & Repeat</h3>
          </div>
          <p className="text-gray-500 text-sm">
            Practice again to improve your interview skills.
          </p>
        </div>

      </div>

      {/* CTA */}
      <div className="mt-20 text-center">
        <h3 className="text-2xl font-bold mb-3">
          Try AI-powered interviews?
        </h3>
        <p className="text-gray-500 mb-6">
          Start a mock interview and get feedback.
        </p>
        <Button size="lg" onClick={handleStartInterview}>
          Start Mock Interview
        </Button>
      </div>
    </div>
  );
}

export default HowItWorksPage;
