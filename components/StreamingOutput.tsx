"use client";
import ReactMarkdown from 'react-markdown';

export default function StreamingOutput({ text, isStreaming }: { text: string; isStreaming: boolean }) {
  if (!text && !isStreaming) return null;

  return (
    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 overflow-y-auto max-h-[500px] mt-4">
      <div className="prose prose-sm max-w-none text-gray-800">
        <ReactMarkdown
          components={{
            h2: ({node, ...props}) => <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-1" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-1" {...props} />,
            li: ({node, ...props}) => <li className="text-gray-700" {...props} />,
            p: ({node, ...props}) => <p className="mb-4 text-gray-700 leading-relaxed" {...props} />,
            strong: ({node, ...props}) => <strong className="font-bold text-gray-900" {...props} />,
          }}
        >
          {text}
        </ReactMarkdown>
        {isStreaming && (
          <span className="inline-block w-2 h-4 bg-violet-500 animate-pulse ml-1 align-middle"></span>
        )}
      </div>
    </div>
  );
}
