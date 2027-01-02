export default {
  framework: '@storybook/react-webpack5',
  // Add legacy stories here as they are reviewed and migrated to CSF.
  stories: [
    '../src/components/Header/Header.stories.js',
    '../src/components/Navs/MobileGalleryNav/MobileGalleryNav.stories.js',
    '../src/components/ArtworkViewer/ArtworkViewer.stories.js',
    '../src/components/GalleryBrowser/GalleryBrowser.stories.js',
    '../src/components/ArtworkInformation/ArtworkInformation.stories.js',
    '../src/components/ArtworkLayout/ArtworkLayout.stories.js',
    '../src/editorial/examples/AuthoringExample.stories.js',
    '../src/components/ArtworkFigure/ArtworkFigure.stories.js',
    '../src/views/About/AboutPage.stories.js',
  ],
  addons: ['@storybook/addon-webpack5-compiler-babel'],
  typescript: { reactDocgen: false },
  babel: async options => ({
    ...options,
    presets: [...(options.presets ?? []), '@babel/preset-react'],
  }),
  webpackFinal: async config => {
    config.module.rules.push({
      test: /\.s[ac]ss$/i,
      use: ['style-loader', 'css-loader', 'sass-loader'],
    });
    return config;
  },
};
