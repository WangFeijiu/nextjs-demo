'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { TopicSummary } from '@/data/topics';

interface SidebarProps {
  topics: TopicSummary[];
}

export default function Sidebar({ topics }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-[280px] flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Logo / 标题 */}
      <div className="px-5 py-5 border-b border-gray-800 flex-shrink-0">
        <h1 className="text-base font-bold text-white tracking-tight">
          Next.js 面试知识点
        </h1>
        <p className="text-xs text-gray-500 mt-1">交互式教学 Demo</p>
      </div>

      {/* 导航列表 */}
      <nav className="flex-1 overflow-y-auto py-3">
        {topics.map((topic) => {
          const isActive = pathname === `/topics/${topic.slug}`;

          return (
            <Link
              key={topic.slug}
              href={`/topics/${topic.slug}`}
              className={`flex items-center gap-3 px-5 py-3 mx-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-blue-500/10 text-white border-l-2 border-blue-500'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              }`}
            >
              {/* 序号图标 */}
              <span
                className={`flex-shrink-0 w-6 h-6 rounded text-xs font-mono flex items-center justify-center ${
                  isActive
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-gray-800 text-gray-500'
                }`}
              >
                {topic.icon}
              </span>

              <div className="min-w-0">
                <div className="font-medium truncate">{topic.title}</div>
                <div className="text-xs text-gray-500 truncate">{topic.description}</div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* 底部信息 */}
      <div className="px-5 py-3 border-t border-gray-800 flex-shrink-0">
        <p className="text-xs text-gray-600">
          Built with Next.js App Router
        </p>
      </div>
    </aside>
  );
}
