import type { Section } from '@/data/topics';

interface ContentPanelProps {
  title: string;
  sections: Section[];
}

export default function ContentPanel({ title, sections }: ContentPanelProps) {
  return (
    <div className="h-full overflow-y-auto px-8 py-8">
      {/* 主题大标题 */}
      <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
      <div className="h-0.5 w-16 bg-blue-500 mb-8" />

      {/* 各小节 */}
      {sections.map((section, i) => (
        <section key={section.id} className={i > 0 ? 'mt-10' : ''}>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-blue-500 rounded-full" />
            {section.heading}
          </h2>

          {/* 段落内容 */}
          {section.content.split('\n\n').map((paragraph, pi) => (
            <div key={pi} className="text-gray-300 leading-7 mb-3 text-sm">
              {paragraph.split('\n').map((line, li) => {
                // 处理列表项
                const isBullet = /^\s*[•\-\*]/.test(line);
                const isNumbered = /^\s*\d+\./.test(line);

                if (isBullet || isNumbered) {
                  return (
                    <div key={li} className="flex gap-2 ml-2">
                      <span className="text-gray-500 flex-shrink-0">
                        {isBullet ? '•' : line.match(/^\s*(\d+\.)/)?.[1]}
                      </span>
                      <span>{line.replace(/^\s*[•\-\*]\s*/, '').replace(/^\s*\d+\.\s*/, '')}</span>
                    </div>
                  );
                }

                return (
                  <p key={li} className="mb-1">
                    {renderInlineCode(line)}
                  </p>
                );
              })}
            </div>
          ))}

          {/* 表格 */}
          {section.table && (
            <div className="mt-4 overflow-x-auto rounded-lg border border-gray-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-800/60">
                    {section.table.headers.map((header, hi) => (
                      <th
                        key={hi}
                        className="px-4 py-2.5 text-left text-gray-300 font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-t border-gray-800/60 hover:bg-gray-800/30 transition-colors"
                    >
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-4 py-2.5 text-gray-400">
                          {renderInlineCode(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {/* 底部间距 */}
      <div className="h-20" />
    </div>
  );
}

/** 渲染行内代码：将 `code` 转换为 <code> 标签 */
function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  if (parts.length === 1) return text;

  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="bg-gray-800 px-1.5 py-0.5 rounded text-[12px] text-pink-400 font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}
