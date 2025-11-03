import { BlogPost } from '../data/mockData';
import Link from 'next/link';

interface BlogSectionProps {
  posts: BlogPost[];
  creatorSlug: string;
}

export default function BlogSection({ posts, creatorSlug }: BlogSectionProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📝 Blog & Updates</h2>
        <span className="text-sm text-gray-500">({posts.length} posts)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            {post.coverImage && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {post.title}
              </h3>
              
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                <span>📅 {new Date(post.publishedAt).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                <span>•</span>
                <span>⏱️ {post.readTime}</span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <span>👁️</span>
                  <span>{post.views.toLocaleString()} views</span>
                </div>
                
                <Link
                  href={`/${creatorSlug}/blog/${post.id}`}
                  className="text-blue-600 font-semibold hover:text-blue-700 transition-colors inline-flex items-center gap-1"
                >
                  Read More
                  <span>→</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
