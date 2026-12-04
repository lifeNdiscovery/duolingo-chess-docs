// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.

 @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */

const sidebars = {
  tutorialSidebar: [
    'introduction',

    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'Getting-Started/overview',
        'Getting-Started/navigating-chess',
        'Getting-Started/starting-a-lesson',
      ],
    },

    {
      type: 'category',
      label: 'Fundamentals',
      items: [
        'Fundamentals/chessboard',
        'Fundamentals/chess-pieces',
        'Fundamentals/piece-movement',
        'Fundamentals/basic-rules',
      ],
    },

    {
      type: 'category',
      label: 'Troubleshooting',
      items: [
        'Troubleshooting/common-issues',
        'Troubleshooting/faq',
      ],
    },
  ],
};

module.exports = sidebars;