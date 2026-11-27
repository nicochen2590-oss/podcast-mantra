/** @type {import('next').NextConfig} */
const STATIC = process.env.PM_STATIC === "1";
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig = {
  reactStrictMode: true,
  // 把「这次是不是静态导出」告诉浏览器端：静态站没有 /api，
  // 转写 / 解析等入口要改成只读提示，而不是重试三次再报网络错误。
  env: { NEXT_PUBLIC_PM_STATIC: STATIC ? "1" : "0" },
  ...(STATIC ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
  ...(BASE_PATH ? { basePath: BASE_PATH, assetPrefix: BASE_PATH } : {}),
  // Next.js 16 默认拦截跨域开发资源；允许本机两种回环地址访问，
  // 否则用 127.0.0.1 打开时 HMR/客户端脚本被挡，React 无法水合、按钮点不动。
  allowedDevOrigins: ["127.0.0.1", "localhost", "10.31.56.201", "10.31.85.122"],
  // 不再把 @ffmpeg-installer/ffmpeg 声明为外部包：
  // 它只在「本机转写」时用，云端没有这个包，写死会导致构建解析失败。
};

export default nextConfig;
