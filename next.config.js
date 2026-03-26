/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
        domains: ['firebasestorage.googleapis.com'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'firebasestorage.googleapis.com',
            },
        ],
    },
    // Headers are not supported in static export. Configure these on the hosting server (e.g., .htaccess).
    // async headers() { ... }
};

module.exports = nextConfig;
