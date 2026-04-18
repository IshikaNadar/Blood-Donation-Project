/** @type {import('next').NextConfig} */
const nextConfig = {
    // Ye line add karne se wo IP wala error chala jayega
    devIndicators: {
        appIsrStatus: false,
    },
    // Agar error fir bhi aaye toh ye use karein:
    // experimental: { allowedDevOrigins: ['192.168.1.12'] }
};

export default nextConfig;