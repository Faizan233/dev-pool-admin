import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config: any) => {
    config.resolve.alias['@shared'] = path.resolve(__dirname, 'shared');
    return config;
  },
};

export default withNextIntl(nextConfig);
