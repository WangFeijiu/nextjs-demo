import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-950 text-gray-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-700 mb-4">404</h1>
        <p className="text-gray-400 mb-8">页面不存在</p>
        <Link
          href="/topics/ssr"
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
