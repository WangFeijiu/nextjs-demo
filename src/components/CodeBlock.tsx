'use client';

import { Highlight, themes } from 'prism-react-renderer';
import CopyButton from './CopyButton';

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
}

export default function CodeBlock({ code, language, filename }: CodeBlockProps) {
  return (
    <div className="relative group">
      {/* 文件名标签 */}
      {filename && (
        <div className="absolute top-2.5 left-4 text-xs text-gray-500 font-mono z-10 select-none">
          {filename}
        </div>
      )}

      {/* 复制按钮 */}
      <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <CopyButton text={code} />
      </div>

      <Highlight theme={themes.vsDark} code={code.trim()} language={language}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre
            style={{ ...style, backgroundColor: 'transparent' }}
            className="p-4 pt-10 text-[13px] leading-6 overflow-x-auto font-mono"
          >
            {tokens.map((line, i) => {
              const lineProps = getLineProps({ line });
              return (
                <div key={i} {...lineProps} className="table-row">
                  <span className="table-cell pr-5 text-right text-gray-600 select-none text-xs w-8">
                    {i + 1}
                  </span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
