'use client';

import { useState } from 'react';
import type { CodeExample } from '@/data/topics';
import CodeBlock from './CodeBlock';

interface CodePanelProps {
  codeExamples: CodeExample[];
}

export default function CodePanel({ codeExamples }: CodePanelProps) {
  const [activeTab, setActiveTab] = useState(0);

  if (!codeExamples || codeExamples.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>暂无代码示例</p>
      </div>
    );
  }

  const current = codeExamples[activeTab];

  return (
    <div className="flex flex-col h-full">
      {/* Tab 栏 */}
      <div className="flex border-b border-gray-800 bg-gray-900/60 flex-shrink-0">
        {codeExamples.map((example, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2.5 text-xs font-mono transition-colors cursor-pointer ${
              i === activeTab
                ? 'text-white border-b-2 border-blue-500 bg-gray-800/60'
                : 'text-gray-500 hover:text-gray-300 border-b-2 border-transparent'
            }`}
          >
            {example.filename}
          </button>
        ))}
      </div>

      {/* 代码内容 */}
      <div className="flex-1 overflow-y-auto">
        <CodeBlock
          code={current.code}
          language={current.language}
          filename={current.filename}
        />
      </div>
    </div>
  );
}
