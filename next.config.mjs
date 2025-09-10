/** @type {import('next').NextConfig} */
const nextConfig = {
    sass:true,
    modules:true,
    images: {
        domains:["fastly.picsum.photos","i.pinimg.com"],
       
    },
};

export default nextConfig;
