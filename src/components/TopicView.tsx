'use client';

import type { Topic, TopicSummary } from '@/data/topics';
import Sidebar from './Sidebar';
import ContentPanel from './ContentPanel';
import CodePanel from './CodePanel';

interface TopicViewProps {
  topic: Topic;
  allTopics: TopicSummary[];
}

export default function TopicView({ topic, allTopics }: TopicViewProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950 text-gray-100">
      {/* 左侧：导航侧边栏 */}
      <Sidebar topics={allTopics} />

      {/* 中间：内容说明区 */}
      <div className="flex-1 min-w-0 border-r border-gray-800">
        <ContentPanel title={topic.title} sections={topic.sections} />
      </div>

      {/* 右侧：代码展示区 */}
      <div className="flex-1 min-w-0">
        <CodePanel codeExamples={topic.codeExamples} />
      </div>
    </div>
  );
}
