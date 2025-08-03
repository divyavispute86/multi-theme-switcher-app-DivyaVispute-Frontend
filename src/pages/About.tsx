import React from 'react';

const About: React.FC = () => (
  <div className="pt-20 pb-8">
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          About Our Theme Switcher
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Experience the power of dynamic theming with our cutting-edge React application
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="product-card p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🎨</span>
          </div>
          <h3 className="text-xl font-bold mb-3">Dynamic Theming</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Switch between three beautiful themes with smooth transitions and stunning visual effects.
          </p>
        </div>

        <div className="product-card p-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">⚡</span>
          </div>
          <h3 className="text-xl font-bold mb-3">Modern Design</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Built with React, TypeScript, and Tailwind CSS for a modern and responsive experience.
          </p>
        </div>
      </div>

      <div className="product-card p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Themes</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
            <div className="text-3xl mb-2">☀️</div>
            <h3 className="font-bold mb-2">Modern Light</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Clean and elegant design with subtle gradients and smooth animations.
            </p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800/20 dark:to-blue-900/20">
            <div className="text-3xl mb-2">🌙</div>
            <h3 className="font-bold mb-2">Dark Elegant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Sophisticated dark theme with elegant typography and refined aesthetics.
            </p>
          </div>
          <div className="text-center p-4 rounded-lg bg-gradient-to-br from-pink-50 to-yellow-50 dark:from-pink-900/20 dark:to-yellow-900/20">
            <div className="text-3xl mb-2">🌈</div>
            <h3 className="font-bold mb-2">Vibrant Colorful</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Bold and energetic design with animated gradients and playful interactions.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default About;
