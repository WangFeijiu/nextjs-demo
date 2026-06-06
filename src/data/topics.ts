export interface Section {
  id: string;
  heading: string;
  content: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface CodeExample {
  filename: string;
  language: string;
  code: string;
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  icon: string;
  sections: Section[];
  codeExamples: CodeExample[];
}

export type TopicSummary = Pick<Topic, 'slug' | 'title' | 'description' | 'icon'>;

export const topics: Topic[] = [
  // ──────────────────────────────────────────────
  // 1. SSR 服务端渲染
  // ──────────────────────────────────────────────
  {
    slug: 'ssr',
    title: 'SSR 服务端渲染',
    description: 'Server-Side Rendering',
    icon: '01',
    sections: [
      {
        id: 'what-is-ssr',
        heading: '什么是 SSR？',
        content:
          'SSR（Server-Side Rendering）即服务端渲染。每次用户发起请求时，服务器实时执行 React 组件的渲染逻辑，生成完整的 HTML 字符串并发送给浏览器。\n\n与传统的客户端渲染不同，用户在收到响应时就能看到完整的页面内容，而不需要等待 JavaScript 下载和执行完毕。这对于 SEO 和首屏性能至关重要。',
      },
      {
        id: 'how-it-works',
        heading: '工作流程',
        content:
          '1. 用户发起页面请求\n2. 服务器执行 React 组件，获取所需数据\n3. 将组件渲染为 HTML 字符串（renderToString / renderToPipeableStream）\n4. 将 HTML 与序列化的数据一起发送给浏览器\n5. 浏览器显示 HTML，用户立即可见\n6. 下载并执行 JavaScript，React 进行「水合（Hydration）」激活页面交互',
      },
      {
        id: 'app-router-ssr',
        heading: 'App Router 中的 SSR',
        content:
          '在 Next.js 13+ 的 App Router 中，组件默认就是服务端组件（RSC）。你可以在组件中直接使用 async/await 获取数据，通过设置 cache: "no-store" 来实现每次请求都重新获取数据（即 SSR 行为）。',
      },
      {
        id: 'ssr-comparison',
        heading: '优缺点对比',
        content:
          'SSR 适合需要实时数据且对 SEO 有要求的页面。但由于每次请求都需要服务器计算，因此服务器负载较高，TTFB（首字节时间）比 SSG 长。',
        table: {
          headers: ['维度', '说明'],
          rows: [
            ['SEO', '✅ 优秀 — 爬虫能拿到完整 HTML'],
            ['首屏速度', '✅ 快 — 不需要等 JS 下载'],
            ['数据实时性', '✅ 实时 — 每次请求重新获取'],
            ['TTFB', '⚠️ 中等 — 需要服务端计算'],
            ['服务器负载', '❌ 高 — 每次请求都要渲染'],
            ['适用场景', '电商详情页、新闻、用户仪表盘'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'page.tsx (App Router)',
        language: 'tsx',
        code: `// App Router 中默认就是服务端组件
// 直接使用 async/await 获取数据
// cache: 'no-store' 表示不缓存，每次请求重新获取（SSR）

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    \`https://api.example.com/products/\${id}\`,
    { cache: 'no-store' }  // ← 关键：关闭缓存 = SSR
  );

  const product = await res.json();

  return (
    <div>
      <h1>{product.name}</h1>
      <p>价格：¥{product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}`,
      },
      {
        filename: 'page.tsx (Pages Router)',
        language: 'tsx',
        code: `// Pages Router 使用 getServerSideProps 实现 SSR
// 每次请求都会执行这个函数

import type { GetServerSideProps } from 'next';

interface Product {
  id: string;
  name: string;
  price: number;
}

export default function ProductPage({
  product,
}: {
  product: Product;
}) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>价格：¥{product.price}</p>
    </div>
  );
}

// 每次请求时执行
export const getServerSideProps: GetServerSideProps = async (
  context
) => {
  const { id } = context.params!;
  const res = await fetch(
    \`https://api.example.com/products/\${id}\`
  );
  const product = await res.json();

  return {
    props: { product }, // 作为 props 传给组件
  };
};`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 2. SSG 静态生成
  // ──────────────────────────────────────────────
  {
    slug: 'ssg',
    title: 'SSG 静态生成',
    description: 'Static Site Generation',
    icon: '02',
    sections: [
      {
        id: 'what-is-ssg',
        heading: '什么是 SSG？',
        content:
          'SSG（Static Site Generation）即静态站点生成。页面在构建时（build time）预先生成 HTML 文件，部署后由 CDN 直接返回，无需服务器参与渲染。\n\n这是性能最优的渲染方式——用户请求直接命中 CDN 缓存，响应时间通常在毫秒级别。博客、文档站、营销页面等内容相对固定的场景非常适合 SSG。',
      },
      {
        id: 'how-it-works',
        heading: '工作流程',
        content:
          '1. 运行 next build 时，Next.js 执行静态页面的数据获取函数\n2. 将每个页面渲染为 HTML 文件，保存到 .next/static 目录\n3. 部署时，HTML 文件被推送到 CDN\n4. 用户请求 → CDN 直接返回 HTML（极快）\n5. 浏览器显示页面 → React Hydration 激活交互',
      },
      {
        id: 'dynamic-ssg',
        heading: '动态路由的静态生成',
        content:
          '对于动态路由（如 /blog/[slug]），使用 generateStaticParams 函数告诉 Next.js 需要预生成哪些路径。这样即使 URL 是动态的，也能在构建时生成所有静态页面。',
      },
      {
        id: 'ssg-comparison',
        heading: '优缺点对比',
        content: 'SSG 在性能和 SEO 方面表现最优，但数据不是实时的。以下是详细的优缺点分析：',
        table: {
          headers: ['维度', '说明'],
          rows: [
            ['响应速度', '✅ 极快 — CDN 直出，毫秒级响应'],
            ['服务器负载', '✅ 极低 — 不需要服务器计算'],
            ['SEO', '✅ 优秀 — 完整 HTML'],
            ['数据实时性', '❌ 差 — 构建时快照，非实时'],
            ['构建时间', '⚠️ 随页面数量增长而变长'],
            ['适用场景', '博客、文档、落地页、营销页面'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'page.tsx (App Router)',
        language: 'tsx',
        code: `// App Router 中默认行为就是 SSG
// 不指定 cache 选项时，fetch 结果会被缓存

export default async function BlogIndex() {
  // 默认缓存 = SSG 行为
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return (
    <div>
      <h1>博客文章</h1>
      <ul>
        {posts.map((post: any) => (
          <li key={post.id}>
            <a href={\`/blog/\${post.slug}\`}>{post.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
      },
      {
        filename: '[slug]/page.tsx (动态路由)',
        language: 'tsx',
        code: `// 动态路由的静态生成
// generateStaticParams 指定要预生成的路径

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = await fetch(
    \`https://api.example.com/posts/\${slug}\`
  );
  const post = await res.json();

  return (
    <article>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
    </article>
  );
}

// 构建时预生成所有博客文章页面
export async function generateStaticParams() {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return posts.map((post: any) => ({
    slug: post.slug,
  }));
}`,
      },
      {
        filename: 'page.tsx (Pages Router)',
        language: 'tsx',
        code: `// Pages Router 使用 getStaticProps 实现 SSG

import type { GetStaticProps } from 'next';

export default function BlogIndex({ posts }) {
  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}

// 构建时执行
export const getStaticProps: GetStaticProps = async () => {
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return {
    props: { posts },
    // 可选：添加 revalidate 开启 ISR
    // revalidate: 60,
  };
};`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 3. ISR 增量静态再生
  // ──────────────────────────────────────────────
  {
    slug: 'isr',
    title: 'ISR 增量静态再生',
    description: 'Incremental Static Regeneration',
    icon: '03',
    sections: [
      {
        id: 'what-is-isr',
        heading: '什么是 ISR？',
        content:
          'ISR（Incremental Static Regeneration）是 SSG 的增强版。它在静态页面的基础上，按设定的时间间隔（revalidate）在后台自动重新生成页面。\n\n核心策略是 Stale-While-Revalidate：用户始终拿到缓存的静态页面（极快），同时后台触发重新生成。生成完成后，后续请求自动切换到新页面。这让你同时拥有了 SSG 的速度和接近实时的数据更新。',
      },
      {
        id: 'flow',
        heading: '请求流程',
        content:
          '1. 用户请求 → 立即返回缓存的静态页面（毫秒级）\n2. 检查是否超过 revalidate 时间\n3. 如果超过，后台触发页面重新生成\n4. 生成完成后替换旧缓存\n5. 下一个用户请求 → 拿到全新内容\n\n注意：触发更新的那个用户看到的仍是旧版本，下一个用户才能看到新版本。',
      },
      {
        id: 'on-demand',
        heading: '按需重新验证（On-Demand ISR）',
        content:
          '除了基于时间的自动重新验证，Next.js 还支持按需触发：\n\n• revalidatePath(\'/posts/1\') — 重新验证特定路径\n• revalidateTag(\'posts\') — 重新验证带有特定 tag 的所有请求\n\n这通常在数据变更后通过 Server Actions 或 API Routes 调用。',
      },
      {
        id: 'isr-comparison',
        heading: '与 SSR / SSG 的对比',
        content: 'ISR 兼顾了 SSG 的速度和 SSR 的数据实时性，是两者的最佳折中方案。',
        table: {
          headers: ['特性', 'SSG', 'ISR', 'SSR'],
          rows: [
            ['渲染时机', '构建时', '构建时 + 后台更新', '请求时'],
            ['响应速度', '极快', '极快', '中等'],
            ['数据实时性', '❌ 构建快照', '⚠️ 准实时', '✅ 实时'],
            ['服务器负载', '极低', '低', '高'],
            ['配置方式', '默认行为', 'revalidate: N', 'cache: no-store'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'page.tsx (时间驱动 ISR)',
        language: 'tsx',
        code: `// App Router: 通过 next.revalidate 配置 ISR
// 每 60 秒最多重新生成一次

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    \`https://api.example.com/products/\${id}\`,
    { next: { revalidate: 60 } } // ← ISR 关键配置
  );
  const product = await res.json();

  return (
    <div>
      <h1>{product.name}</h1>
      <p>价格: ¥{product.price}</p>
    </div>
  );
}`,
      },
      {
        filename: 'actions.ts (按需 ISR)',
        language: 'tsx',
        code: `// Server Action: 数据变更后触发按需重新验证

'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

export async function updateProduct(formData: FormData) {
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;

  // 更新数据库...
  await fetch(\`https://api.example.com/products/\${id}\`, {
    method: 'PUT',
    body: JSON.stringify({ name }),
  });

  // 方式一：重新验证特定路径
  revalidatePath(\`/products/\${id}\`);

  // 方式二：重新验证带有特定 tag 的所有请求
  // 在 fetch 时添加: { next: { tags: ['products'] } }
  // revalidateTag('products');
}`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 4. CSR 客户端渲染
  // ──────────────────────────────────────────────
  {
    slug: 'csr',
    title: 'CSR 客户端渲染',
    description: 'Client-Side Rendering',
    icon: '04',
    sections: [
      {
        id: 'what-is-csr',
        heading: '什么是 CSR？',
        content:
          'CSR（Client-Side Rendering）和传统的 SPA（单页应用）行为一致：浏览器先收到一个空白的 HTML Shell，然后由 JavaScript 下载所需数据并渲染页面内容。\n\n在 Next.js 中，通过使用 "use client" 声明客户端组件，配合 useEffect、useState 等 Hooks，或者使用 SWR、React Query 等数据获取库来实现客户端渲染。',
      },
      {
        id: 'when-to-use',
        heading: '何时使用 CSR？',
        content:
          'CSR 不适合需要 SEO 的页面，但对于以下场景很合适：\n\n• 用户仪表盘 / 个人中心（登录后才能看的内容）\n• 后台管理系统\n• 实时数据面板（股票、监控）\n• 不需要搜索引擎索引的交互密集型页面\n\n这些页面不需要爬虫索引，且数据需要频繁更新，CSR 是最佳选择。',
      },
      {
        id: 'csr-vs-ssr',
        heading: 'CSR vs SSR 对比',
        content: '根据页面是否需要 SEO 和数据实时性来选择合适的渲染方式。',
        table: {
          headers: ['维度', 'CSR', 'SSR'],
          rows: [
            ['首屏内容', '❌ 需要等 JS 加载和数据请求', '✅ 直接返回完整 HTML'],
            ['SEO', '❌ 爬虫看到空白页面', '✅ 完整 HTML'],
            ['交互响应', '✅ 本地渲染，无需请求服务器', '⚠️ 需要服务端渲染'],
            ['服务器负载', '✅ 极低', '❌ 高'],
            ['适用场景', '后台、仪表盘、私人页面', '公开页面、需要 SEO'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'Dashboard.tsx',
        language: 'tsx',
        code: `'use client'; // ← 声明为客户端组件

import { useState, useEffect } from 'react';

interface DashboardData {
  users: number;
  revenue: number;
  orders: number;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 客户端获取数据
    fetch('/api/dashboard')
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!data) {
    return <div>加载失败</div>;
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="card">
        <h3>用户数</h3>
        <p>{data.users}</p>
      </div>
      <div className="card">
        <h3>收入</h3>
        <p>¥{data.revenue}</p>
      </div>
      <div className="card">
        <h3>订单</h3>
        <p>{data.orders}</p>
      </div>
    </div>
  );
}`,
      },
      {
        filename: 'useSWR.ts (推荐方式)',
        language: 'tsx',
        code: `'use client';

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Dashboard() {
  const { data, error, isLoading } = useSWR(
    '/api/dashboard',
    fetcher,
    {
      refreshInterval: 30000, // 每 30 秒自动刷新
    }
  );

  if (error) return <div>加载失败</div>;
  if (isLoading) return <div>加载中...</div>;

  return (
    <div>
      <h1>实时仪表盘</h1>
      <p>用户: {data.users}</p>
      <p>收入: ¥{data.revenue}</p>
      {/* 自动刷新，无需手动管理 */}
    </div>
  );
}`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 5. 水合 Hydration
  // ──────────────────────────────────────────────
  {
    slug: 'hydration',
    title: '水合 Hydration',
    description: '服务端 HTML 到可交互应用的关键步骤',
    icon: '05',
    sections: [
      {
        id: 'what-is-hydration',
        heading: '什么是水合？',
        content:
          '水合（Hydration）是 Next.js 中一个核心机制。当服务器生成 HTML 发送给浏览器后，这些 HTML 是「静态」的——用户能看到内容但无法交互。React 需要在客户端重新「激活」这些 DOM，将事件处理函数和状态管理关联上去，这个过程就叫水合。\n\n简而言之：SSR/SSG 生成静态 HTML → Hydration 使其变为可交互的 React 应用。',
      },
      {
        id: 'hydration-process',
        heading: '完整流程',
        content:
          '① Server：React 组件渲染为 HTML 字符串\n② Network：HTML + 序列化数据 + JS Bundle 发送到浏览器\n③ Browser：浏览器立即显示 HTML（FCP 极快，但不可交互）\n④ Download：浏览器下载并解析 JavaScript\n⑤ Hydration：React 将 JS 事件绑定到现有 DOM 上（TTI 完成）\n\n关键点：Hydration 假设服务端渲染的 DOM 结构和客户端渲染的 DOM 结构完全一致，否则会报错。',
      },
      {
        id: 'mismatch',
        heading: '水合不匹配错误',
        content:
          '当服务端和客户端渲染结果不一致时，React 会报 Hydration Mismatch 警告。常见原因包括：\n\n• 使用了浏览器特有 API（window.innerWidth、document.title）\n• 使用了动态值（Date.now()、Math.random()）\n• 不正确的 HTML 嵌套（<p> 里嵌套 <div>）\n• 第三方库在挂载时修改 DOM\n\n解决方案：将动态内容放在 useEffect 中，确保只在客户端渲染。',
      },
      {
        id: 'selective-hydration',
        heading: '选择性水合（Selective Hydration）',
        content:
          'Next.js 13+ App Router 引入了选择性水合机制。React 不再按顺序逐一水合整个页面，而是根据用户交互的紧急程度，优先水合用户正在交互的组件。\n\n例如：用户点击了一个按钮，React 会暂停其他组件的水合，优先处理该按钮所在的组件树，从而提升用户感知的响应速度。',
      },
    ],
    codeExamples: [
      {
        filename: 'mismatch.tsx (❌ 错误示例)',
        language: 'tsx',
        code: `// ❌ 水合不匹配：服务端和客户端渲染结果不同

export default function Page() {
  // 服务端渲染时 Date.now() 的值
  // 和客户端水合时的值 不同 → Hydration Mismatch!
  const time = new Date().toISOString();

  // 服务端无法获取 window 对象
  const width = window.innerWidth; // ReferenceError!

  return (
    <div>
      <p>当前时间：{time}</p>
      <p>窗口宽度：{width}</p>
    </div>
  );
}`,
      },
      {
        filename: 'fixed.tsx (✅ 正确示例)',
        language: 'tsx',
        code: `'use client';

import { useState, useEffect } from 'react';

export default function Page() {
  const [time, setTime] = useState('');
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // ✅ 只在客户端执行，避免水合不匹配
    setTime(new Date().toISOString());
    setWidth(window.innerWidth);

    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <p>当前时间：{time || '加载中...'}</p>
      <p>窗口宽度：{width || '—'}</p>
    </div>
  );
}`,
      },
      {
        filename: 'suspense.tsx (流式水合)',
        language: 'tsx',
        code: `import { Suspense, lazy } from 'react';

// 延迟加载重型组件，避免阻塞其他组件的水合
const HeavyChart = lazy(() => import('./HeavyChart'));

export default function Dashboard() {
  return (
    <div>
      {/* 这部分立即水合 */}
      <h1>数据概览</h1>
      <p>以下是最新的数据分析结果。</p>

      {/* 这部分延迟水合 */}
      <Suspense fallback={<div>图表加载中...</div>}>
        <HeavyChart />
      </Suspense>
    </div>
  );
}`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 6. SPA vs Next.js
  // ──────────────────────────────────────────────
  {
    slug: 'spa-vs-nextjs',
    title: 'SPA vs Next.js',
    description: '传统单页应用与 Next.js 的核心区别',
    icon: '06',
    sections: [
      {
        id: 'architecture',
        heading: '架构对比',
        content:
          '传统 SPA（如 create-react-app / Vite）：浏览器请求 → 返回空白 HTML + JS Bundle → 下载执行 JS → 客户端渲染 → 用户看到内容。首屏白屏时间长，SEO 差。\n\nNext.js：浏览器请求 → 服务器渲染完整 HTML → 用户立即可见 → 下载 JS → Hydration → 可交互。首屏极快，SEO 优秀。',
      },
      {
        id: 'detailed-comparison',
        heading: '详细对比',
        content: '以下从多个维度对比传统 SPA 和 Next.js 的核心差异：',
        table: {
          headers: ['对比维度', '传统 SPA', 'Next.js'],
          rows: [
            ['首屏渲染', '需等 JS 下载执行完', '服务端直接返回 HTML'],
            ['SEO', '❌ 爬虫看到空页面', '✅ 完整 HTML'],
            ['路由', '纯客户端路由', '服务端 + 客户端路由'],
            ['代码分割', '需手动配置', '自动按页面分割'],
            ['数据获取', '只能在客户端', '服务端 / 客户端 / 构建时'],
            ['部署', '静态文件服务器即可', '需 Node.js（SSR）或 CDN（SSG）'],
            ['白屏时间', '较长', '极短'],
          ],
        },
      },
      {
        id: 'when-to-choose',
        heading: '如何选择？',
        content:
          '选 SPA 的场景：\n• 内部管理后台，不需要 SEO\n• 应用交互极其复杂，几乎全是客户端逻辑\n• 团队不需要服务端能力，追求开发简单\n\n选 Next.js 的场景：\n• 需要良好的 SEO（博客、电商、官网）\n• 首屏性能要求高\n• 需要混合渲染（部分 SSR、部分 SSG、部分 CSR）\n• 需要 API Routes 做 BFF（Backend for Frontend）',
      },
    ],
    codeExamples: [
      {
        filename: 'spa-flow.tsx (传统 SPA)',
        language: 'tsx',
        code: `// 传统 SPA：index.html 是空的，所有渲染靠 JS

// public/index.html
// <div id="root"></div>  ← 只有一个空 div

// src/App.tsx — 所有渲染在客户端进行
import { useState, useEffect } from 'react';

export default function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // 客户端获取数据 → 首屏白屏
    fetch('/api/posts')
      .then(r => r.json())
      .then(setPosts);
  }, []);

  if (posts.length === 0) return <Spinner />;

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        filename: 'nextjs-flow.tsx (Next.js)',
        language: 'tsx',
        code: `// Next.js：服务器渲染完整 HTML，用户立即可见

// app/blog/page.tsx — 服务端组件
export default async function BlogPage() {
  // 在服务器上获取数据 → HTML 已包含内容
  const res = await fetch('https://api.example.com/posts');
  const posts = await res.json();

  return (
    <ul>
      {posts.map((post: any) => (
        <li key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}

// 用户收到的 HTML 已经包含了所有文章标题和内容
// 不需要等 JS 下载就能看到页面
// JS 加载后 React 进行 Hydration，激活交互`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 7. App Router 路由系统
  // ──────────────────────────────────────────────
  {
    slug: 'app-router',
    title: 'App Router 路由系统',
    description: '文件系统路由、布局嵌套、特殊文件约定',
    icon: '07',
    sections: [
      {
        id: 'file-based-routing',
        heading: '文件系统路由',
        content:
          'Next.js App Router 基于文件夹结构定义路由。每个文件夹代表一个路由段，page.tsx 使该路由可访问。\n\n特殊语法：\n• [slug] — 动态路由段（如 /blog/hello-world）\n• [...slug] — Catch-all 路由（匹配多层路径）\n• [[...slug]] — 可选 Catch-all（也匹配根路径）\n• (group) — 路由组（不影响 URL，仅用于组织代码）',
      },
      {
        id: 'special-files',
        heading: '特殊文件约定',
        content:
          'App Router 定义了一系列特殊文件，每个都有明确职责：\n\n• layout.tsx — 共享布局，导航时不重新渲染\n• page.tsx — 路由页面（唯一使 URL 可访问的文件）\n• loading.tsx — 加载状态（自动包裹 Suspense）\n• error.tsx — 错误边界（必须是客户端组件）\n• not-found.tsx — 404 未找到页面\n• template.tsx — 类似 layout 但每次导航重新挂载',
      },
      {
        id: 'layout-nesting',
        heading: '布局嵌套',
        content:
          'App Router 最强大的特性之一是布局嵌套。根 layout.tsx 包裹所有页面，子目录可以定义自己的 layout.tsx，形成嵌套布局链。\n\n关键区别：layout.tsx 在导航时不会重新渲染（保持状态），而 template.tsx 会重新挂载。这使得 layout 非常适合放导航栏、侧边栏等持久 UI。',
      },
      {
        id: 'pages-vs-app',
        heading: 'Pages Router vs App Router',
        content: 'App Router 是 Next.js 13+ 引入的全新路由系统，逐步替代传统 Pages Router：',
        table: {
          headers: ['特性', 'Pages Router (pages/)', 'App Router (app/)'],
          rows: [
            ['路由定义', '文件名即路由', '文件夹 + page.tsx'],
            ['布局', '_app.tsx 全局，需手动嵌套', 'layout.tsx 原生嵌套'],
            ['数据获取', 'getServerSideProps / getStaticProps', '组件内 async/await'],
            ['服务端组件', '不支持', '默认 RSC'],
            ['流式渲染', '不支持', '原生 Suspense 流式传输'],
            ['错误处理', '_error.tsx', 'error.tsx 组件级'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'layout.tsx (根布局)',
        language: 'tsx',
        code: `// app/layout.tsx — 根布局（必须包含 html 和 body）
// 导航时不会重新渲染

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <header>
          <nav>
            <a href="/">首页</a>
            <a href="/blog">博客</a>
            <a href="/about">关于</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}`,
      },
      {
        filename: 'blog/layout.tsx (嵌套布局)',
        language: 'tsx',
        code: `// app/blog/layout.tsx — 博客模块的专属布局
// 只在 /blog/* 路由下生效
// 导航到其他博客文章时，这个布局保持不变

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <aside className="w-64">
        <h3>博客分类</h3>
        <ul>
          <li><a href="/blog/tech">技术</a></li>
          <li><a href="/blog/life">生活</a></li>
        </ul>
      </aside>
      <div className="flex-1">{children}</div>
    </div>
  );
}`,
      },
      {
        filename: 'file-structure.txt (目录结构)',
        language: 'tsx',
        code: `app/
├── layout.tsx              # 根布局 → 所有页面共享
├── page.tsx                # 首页 → /
├── loading.tsx             # 全局加载状态
├── error.tsx               # 全局错误边界
│
├── blog/
│   ├── layout.tsx          # 博客布局 → /blog/* 共享
│   ├── page.tsx            # 博客首页 → /blog
│   ├── loading.tsx         # 博客加载状态
│   └── [slug]/
│       └── page.tsx        # 博客文章 → /blog/:slug
│
├── (marketing)/            # 路由组 → 不影响 URL
│   ├── layout.tsx          # 营销页共享布局
│   ├── about/page.tsx      # → /about（无 marketing 前缀）
│   └── contact/page.tsx    # → /contact
│
└── dashboard/
    ├── layout.tsx          # 仪表盘布局
    ├── page.tsx            # → /dashboard
    └── settings/page.tsx   # → /dashboard/settings`,
      },
    ],
  },

  // ──────────────────────────────────────────────
  // 8. 服务端与客户端组件
  // ──────────────────────────────────────────────
  {
    slug: 'server-client-components',
    title: '服务端与客户端组件',
    description: 'React Server Components vs Client Components',
    icon: '08',
    sections: [
      {
        id: 'what-is-rsc',
        heading: '什么是 Server Components？',
        content:
          'React Server Components（RSC）是 React 18+ 引入的全新组件类型。在 Next.js App Router 中，组件默认都是服务端组件。\n\n服务端组件只在服务器上渲染，生成的结果是纯 HTML，不会发送任何 JavaScript 到客户端。这意味着你可以直接在组件中访问数据库、读取文件系统、使用环境变量，而不会增加客户端 Bundle 大小。',
      },
      {
        id: 'client-components',
        heading: '什么是 Client Components？',
        content:
          '需要交互、状态管理或浏览器 API 的组件需要声明 "use client" 成为客户端组件。它们会在浏览器中渲染（也会在 SSR 时预渲染），可以使用 useState、useEffect、onClick 等所有 React 特性。\n\n规则很简单：需要交互 → "use client"，否则默认服务端组件。',
      },
      {
        id: 'composition',
        heading: '组合使用模式',
        content:
          'Server Components 可以导入并渲染 Client Components，但 Client Components 不能直接导入 Server Components。\n\n如果需要在 Client 组件中嵌入 Server 组件的内容，可以通过 children props 传递（slot 模式）。这是一种非常重要的架构模式：\n\n• Server Component 获取数据\n• 将数据作为 props 传递给 Client Component\n• Client Component 负责交互逻辑',
      },
      {
        id: 'comparison',
        heading: '详细对比',
        content: '服务端组件和客户端组件各有适用场景，关键在于正确选择：',
        table: {
          headers: ['维度', 'Server Component', 'Client Component'],
          rows: [
            ['渲染位置', '服务端', '客户端（浏览器）'],
            ['JS Bundle', '❌ 不包含', '✅ 包含'],
            ['可用 API', 'Node.js 全部', '仅浏览器 API'],
            ['交互性', '❌ 无（纯 HTML）', '✅ 有（状态、事件）'],
            ['数据获取', '直接查数据库', '通过 API / fetch'],
            ['声明方式', '默认', '"use client"'],
            ['安全性', '可安全使用密钥', '不能放敏感信息'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        filename: 'server-component.tsx',
        language: 'tsx',
        code: `// ✅ 服务端组件（默认，无需声明）
// 可以直接访问数据库和文件系统
// 不会被打包到客户端 JS 中

import { db } from '@/lib/db';
import { LikeButton } from './LikeButton'; // 导入客户端组件

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 直接查询数据库！零 API 开销
  const post = await db.post.findUnique({
    where: { id },
  });

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>

      {/* 服务端获取数据 → 传递给客户端组件 */}
      <LikeButton
        postId={post.id}
        initialLikes={post.likes}
      />
    </article>
  );
}`,
      },
      {
        filename: 'LikeButton.tsx (客户端组件)',
        language: 'tsx',
        code: `'use client'; // ← 声明为客户端组件

import { useState } from 'react';

interface LikeButtonProps {
  postId: string;
  initialLikes: number;
}

export function LikeButton({
  postId,
  initialLikes,
}: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);

    // 调用 API 更新数据库
    await fetch(\`/api/posts/\${postId}/like\`, {
      method: 'POST',
      body: JSON.stringify({ liked: !liked }),
    });
  };

  return (
    <button onClick={handleLike}>
      {liked ? '❤️' : '🤍'} {likes}
    </button>
  );
}`,
      },
      {
        filename: 'composition.tsx (组合模式)',
        language: 'tsx',
        code: `// 服务端组件
import { fetchData } from '@/lib/data';
import { InteractiveWrapper } from './InteractiveWrapper';

// 这是服务端组件
export default async function Page() {
  const data = await fetchData();

  return (
    <div>
      <h1>{data.title}</h1>

      {/* ✅ 通过 children 传递服务端内容到客户端组件 */}
      <InteractiveWrapper>
        <p>这段内容由服务端组件渲染</p>
        <p>但被包裹在可交互的客户端组件中</p>
        <ul>
          {data.items.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </InteractiveWrapper>
    </div>
  );
}

// ──────────────────────────────────────
// InteractiveWrapper.tsx
'use client';

import { useState } from 'react';

export function InteractiveWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '收起' : '展开'}
      </button>
      {isOpen && children}
    </div>
  );
}`,
      },
    ],
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getAllTopicSummaries(): TopicSummary[] {
  return topics.map(({ slug, title, description, icon }) => ({
    slug,
    title,
    description,
    icon,
  }));
}
