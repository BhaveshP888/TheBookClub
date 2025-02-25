"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <>
      <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-20 h-screen ">
        <div className="container max-w-5xl mx-auto px-6 flex flex-col-reverse lg:flex-row items-center">
          {/* Left Content */}
          <motion.div
            className="lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mt-4">
              Welcome to <span className="text-blue-500 ">The Book Club</span>
            </h1>
            <p className="mt-4 text-lg lg:text-xl text-gray-300">
              Discover, share, and collaborate with fellow book lovers in our
              vibrant online book club.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="px-6 py-3 text-lg bg-blue-500 hover:bg-blue-600">
                Join the Club
              </Button>
              <Button className="px-6 py-3 text-lg bg-gray-700 hover:bg-gray-600">
                Explore Books
              </Button>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-4 bg-gray-800 rounded-2xl shadow-xl max-w-md">
              <CardContent className="text-center">
                <BookOpen className="text-blue-500 w-12 h-12 mx-auto" />
                <h2 className="mt-4 text-2xl font-semibold text-white">
                  Discover New Reads
                </h2>
                <p className="mt-2 text-gray-400">
                  Get to discover and explore new books from your favorite
                  authors , involve in discussions and share your thoughts with
                  fellow book lovers.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
      </section>
    </>
  );
};

export default HeroSection;
