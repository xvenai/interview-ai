// 本地截图脚本：用系统 Edge + Playwright 按 375×800（2x）截取线上各页面
// 前置：node scripts/shotsite.cjs 不需要；直接读 .shot-token 注入 localStorage
// 用法：node scripts/shoot.cjs
const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const token = fs.readFileSync(path.join(root, '.shot-token'), 'utf8').trim()
const BASE = 'https://xvenai.github.io/interview-ai'
const OUT = path.join(root, 'docs', 'screenshots')
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
// 演示接口前的阿里云 WAF 会按 UA 拦截 HeadlessChrome，返回 405，所以必须伪装成正常 Edge
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0'

const routes = [
  ['01-login', '#/login', 1500],
  ['02-register', '#/register', 1500],
  ['03-home', '#/home', 6000],
  ['04-article', '#/article/41156', 6000],
  ['05-collect', '#/collect', 6000],
  ['06-like', '#/like', 6000],
  ['07-history', '#/history', 6000],
  ['08-user', '#/user', 6000],
]

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch({
    executablePath: EDGE,
    headless: true,
    args: ['--disable-blink-features=AutomationControlled'],
  })
  const ctx = await browser.newContext({
    userAgent: UA,
    viewport: { width: 375, height: 800 },
    deviceScaleFactor: 2,
    locale: 'zh-CN',
    isMobile: true,
    hasTouch: true,
  })
  await ctx.addInitScript((t) => localStorage.setItem('token', t), token)
  const page = await ctx.newPage()

  for (const [name, hash, wait] of routes) {
    await page.goto(BASE + '/' + hash, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(wait)
    const info = await page.evaluate(() => ({
      w: document.documentElement.clientWidth,
      tabs: document.querySelectorAll('.van-tabbar-item').length,
      items: document.querySelectorAll('.article-item').length,
      text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 50),
    }))
    await page.screenshot({ path: path.join(OUT, name + '.png') })
    console.log(name, JSON.stringify(info))
  }

  await browser.close()
})()
