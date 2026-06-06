import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTopicBySlug, getAllTopicSummaries, topics } from '@/data/topics';
import TopicView from '@/components/TopicView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return topics.map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return { title: '未找到' };

  return {
    title: `${topic.title} | Next.js 面试知识点`,
    description: topic.description,
  };
}

export default async function TopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const allTopics = getAllTopicSummaries();

  return <TopicView topic={topic} allTopics={allTopics} />;
}
