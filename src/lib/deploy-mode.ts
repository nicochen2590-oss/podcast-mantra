/**
 * 部署形态开关。
 *
 * 静态导出（EdgeOne Pages Drop / GitHub Pages / OSS…）不带任何 /api 路由：
 * 转写要跑本机的 ffmpeg + whisper 模型，解析链接、AI 整理也要 Node 服务端，
 * 这些能力在静态站上不存在。这里统一收口，好让界面给出准确的提示，
 * 而不是把 404 当成"网络超时"重试三次。
 */
export const IS_STATIC_DEPLOY = process.env.NEXT_PUBLIC_PM_STATIC === "1";

/** 静态站上点「在本机试转」时给出的解释 */
export const STATIC_READONLY_ASR =
  "线上这份是静态部署，没有转写接口。转写要跑你电脑上的 ffmpeg 和 whisper 模型，请在本机 localhost:3000 的书斋里转；线上这边只用来阅读。";

/** 静态站上添加内容 / 解析链接时给出的解释 */
export const STATIC_READONLY_PARSE =
  "线上这份是静态部署，添加内容需要本机服务端来解析链接，请在本机 localhost:3000 的书斋里添加。";

/** 请求打到了服务端但返回的不是 JSON（例如静态站的 404 页面）时的提示 */
export function apiUnavailableMessage(status: number): string {
  if (status === 404 || IS_STATIC_DEPLOY) return STATIC_READONLY_ASR;
  if (status === 401 || status === 403) return "转写接口拒绝了这次请求（鉴权失败），先停在这里。";
  return `转写接口返回 ${status}，先停在这里。已经转好的部分都在。`;
}
