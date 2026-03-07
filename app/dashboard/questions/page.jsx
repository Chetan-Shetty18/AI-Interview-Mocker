"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Brain, Code, Database, Layout, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";

function QuestionsPage() {
  const router = useRouter();

  const handleStartPractice = () => {
    router.push("/dashboard");
  };
  return (
    <div className="py-10">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold">Questions</h2>
        <p className="text-gray-500 mt-2">
          Practice interview questions with AI
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h3 className="text-sm text-gray-500">Questions Available</h3>
          <p className="text-3xl font-bold mt-2">50+</p>
        </div>

        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h3 className="text-sm text-gray-500">AI Help</h3>
          <p className="text-3xl font-bold mt-2">Yes</p>
        </div>

        <div className="p-6 border rounded-xl bg-white shadow-sm">
          <h3 className="text-sm text-gray-500">Ready to Use</h3>
          <p className="text-3xl font-bold mt-2">Quick</p>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">Question Categories</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* DSA */}
          <div className="border rounded-xl p-6 hover:shadow-md transition cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <Brain className="text-primary" />
              <h4 className="font-bold text-lg">DSA</h4>
            </div>
            <p className="text-sm text-gray-500">
              Arrays, Strings, Trees, Graphs, and more.
            </p>
          </div>

          {/* Backend */}
          <div className="border rounded-xl p-6 hover:shadow-md transition cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <Database className="text-primary" />
              <h4 className="font-bold text-lg">Backend</h4>
            </div>
            <p className="text-sm text-gray-500">
              APIs, Databases, Authentication.
            </p>
          </div>

          {/* Frontend */}
          <div className="border rounded-xl p-6 hover:shadow-md transition cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <Layout className="text-primary" />
              <h4 className="font-bold text-lg">Frontend</h4>
            </div>
            <p className="text-sm text-gray-500">
              React, UI design, performance.
            </p>
          </div>

          {/* System Design */}
          <div className="border rounded-xl p-6 hover:shadow-md transition cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <Code className="text-primary" />
              <h4 className="font-bold text-lg">System Design</h4>
            </div>
            <p className="text-sm text-gray-500">
              System architecture and design.
            </p>
          </div>

          {/* HR */}
          <div className="border rounded-xl p-6 hover:shadow-md transition cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <MessageSquare className="text-primary" />
              <h4 className="font-bold text-lg">HR & Behavioral</h4>
            </div>
            <p className="text-sm text-gray-500">
              Communication, teamwork, culture.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-14 text-center">
        <h3 className="text-2xl font-bold mb-2">
          Ready to practice?
        </h3>
        <p className="text-gray-500 mb-6">
          Pick a category and start your mock interview.
        </p>
        <Button size="lg" onClick={handleStartPractice}>
          Start Practice
        </Button>
      </div>
    </div>
  );
}

export default QuestionsPage;
