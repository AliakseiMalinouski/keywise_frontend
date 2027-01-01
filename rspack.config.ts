import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from '@rspack/cli';
import { rspack, type SwcLoaderOptions } from '@rspack/core';
import { ReactRefreshRspackPlugin } from '@rspack/plugin-react-refresh';

const LOCAL_BACKEND_API_PATH = 'http://localhost:3000/';

const getApiPath = () => {
  const isDev = process.env.NODE_ENV === 'development';

  if(isDev) {
    return LOCAL_BACKEND_API_PATH;
  }

  return process.env.KEYWISE_API_PATH ?? '';
};

const root = path.dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV === 'development';
const apiPath = getApiPath();

export default defineConfig({
  entry: {
    main: './src/main.tsx',
  },
  output: {
    path: path.join(root, 'dist'),
    publicPath: '/',
    clean: true,
  },
  target: ['browserslist:last 2 versions, > 0.2%, not dead, Firefox ESR'],
  resolve: {
    extensions: ['...', '.ts', '.tsx', '.jsx'],
    tsConfig: path.join(root, 'tsconfig.json'),
    alias: {
      '&types': path.resolve(root, 'src/types'),
      '&constants': path.resolve(root, 'src/constants'),
      '&utils': path.resolve(root, 'src/utils'),
      '&containers': path.resolve(root, 'src/containers'),
      '&hooks': path.resolve(root, 'src/hooks'),
      '&pages': path.resolve(root, 'src/pages'),
      '&ui': path.resolve(root, 'src/ui'),
    },
  },
  module: {
    rules: [
      {
        test: /\.(?:png|jpe?g|gif|webp|ico|svg)$/i,
        type: 'asset',
      },
      {
        test: /\.css$/,
        type: 'css/auto',
      },
      {
        test: /\.(?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$/,
        use: [
          {
            loader: 'builtin:swc-loader',
            options: {
              detectSyntax: 'auto',
              jsc: {
                transform: {
                  react: {
                    runtime: 'automatic',
                    development: isDev,
                    refresh: isDev,
                  },
                },
              },
            } satisfies SwcLoaderOptions,
          },
        ],
      },
    ],
  },
  plugins: [
    new rspack.CopyRspackPlugin({
      patterns: [
        {
          from: path.join(root, 'public'),
          to: '.',
          noErrorOnMissing: true,
        },
      ],
    }),
    new rspack.HtmlRspackPlugin({
      template: './templates/index.html',
    }),
    // Static hosting has no SPA fallback, so client routes need their own HTML file.
    new rspack.HtmlRspackPlugin({
      template: './templates/about.html',
      filename: 'about/index.html',
    }),
    new rspack.DefinePlugin({
      'process.env.KEYWISE_API_PATH': JSON.stringify(apiPath),
    }),
    isDev && new ReactRefreshRspackPlugin(),
  ],
  devServer: {
    open: 'http://localhost:8080/',
    historyApiFallback: true,
  },
});
