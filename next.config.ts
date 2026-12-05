import type { NextConfig } from "next";
import { withCanvas } from '@rishi-thak/nextcanvas/next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default withCanvas(nextConfig);
