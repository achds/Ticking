# Ticking — 人生倒计时

一个极简的人生倒计时页面，以大字体实时显示距离目标年龄剩余的年、月、日、时、分、秒。

![preview](https://img.shields.io/badge/status-demo-informational)

## 预览

页面以深灰背景 + 白色大字呈现倒计时，风格克制、信息密度高：

```
70Y  00M  00D  00:00:00
```

10 秒后底部淡入一个「Visit Blog」按钮。

## 功能特性

- **实时倒计时** — 每秒刷新，精确到秒
- **网络时间校准** — 通过 [WorldTimeAPI](https://worldtimeapi.org/) 同步时间，每 5 分钟自动校正，避免本地时钟偏差
- **本地时间兜底** — 网络时间获取失败时自动回退到本地时间
- **响应式布局** — 适配桌面 / 平板 / 手机，小屏幕自动缩放
- **自定义字体** — 内置阿里巴巴普惠体 Heavy 子集

## 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/your-username/time.git
cd time
```

### 2. 配置个人信息

打开 `script.js`，修改以下两处：

```js
// 出生日期（改为你的真实生日）
this.birthDate = new Date(2000, 0, 1); // 月份从 0 开始，1月 = 0

// 目标年龄（改为你想倒计到的年龄）
this.targetDate = new Date(this.birthDate.getFullYear() + 80, ...);
```

如需修改跳转链接，编辑 `index.html` 中的：

```html
<a href="https://your-blog-url.com" target="_blank" id="jump-btn" class="jump-button">Visit Blog</a>
```

### 3. 本地运行

直接用浏览器打开 `index.html` 即可，无需构建工具。

或使用任意静态服务器：

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .
```

## 项目结构

```
Ticking/
├── index.html              # 主页面
├── script.js               # 倒计时逻辑
├── style.css               # 样式
├── fonts/
│   ├── Alibaba-PuHuiTi-Heavy.subset.ttf   # 子集字体
│   └── LICENSE                             # 字体授权声明
├── favicon.ico             # 网站图标
└── README.md
```

## 自定义

| 想改什么 | 去哪改 |
|---------|--------|
| 出生年份 / 目标年龄 | `script.js` → `CountdownTimer` 构造函数 |
| 跳转按钮链接 | `index.html` → `<a href="...">` |
| 按钮显示延迟时间 | `script.js` → 末尾 `setTimeout` 的毫秒数 |
| 配色方案 | `style.css` → `background-color` / `color` |
| 字体 | 替换 `fonts/` 下的文件 + 修改 `@font-face` |

## 技术栈

- 纯 HTML / CSS / JavaScript，零依赖
- 阿里巴巴普惠体（子集化）
- WorldTimeAPI 网络时间同步

## 字体授权

本项目内置 [阿里巴巴普惠体 Heavy](https://www.alibabafont.taobao.com/) 的子集版本。

- ✅ 个人使用免费
- ✅ 商业使用免费
- ⚠️ 再分发时须保留版权声明与许可文本（已包含在 `fonts/LICENSE`）

如需使用完整字体，请前往官网下载。

## License

MIT
