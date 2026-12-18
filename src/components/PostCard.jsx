import { useDispatch, useSelector } from 'react-redux';
import { ThumbsUp, ThumbsDown, Eye, ArrowUpRight } from 'lucide-react';
import { setSelectedPost, toggleReaction } from '../redux/slices/postSlice';

export default function PostCard({ post }) {
  const dispatch = useDispatch();
  const reaction = useSelector((state) => state.posts.userReactions[post.id]);

  const handleReact = (e, type) => {
    e.stopPropagation();
    dispatch(toggleReaction({ postId: post.id, type }));
  };

  return (
    <div
      onClick={() => dispatch(setSelectedPost(post))}
      className="card h-100 border rounded-3 shadow-sm"
      style={{ cursor: 'pointer' }}
    >
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <div className="d-flex flex-wrap gap-1 mb-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="badge bg-light text-dark border fw-normal text-capitalize"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h2 className="card-title h6 fw-bold text-dark mb-2">
            {post.title}
          </h2>

          <p
            className="card-text text-muted small mb-0"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {post.body}
          </p>
        </div>

        <div className="d-flex align-items-center justify-content-between border-top pt-3 mt-4 text-muted small">
          <div className="d-flex align-items-center gap-3">
            <button
              onClick={(e) => handleReact(e, 'like')}
              className={`btn btn-sm btn-link p-0 text-decoration-none d-flex align-items-center gap-1 ${
                reaction === 'like' ? 'text-dark fw-bold' : 'text-muted'
              }`}
            >
              <ThumbsUp size={14} />
              {post.reactions?.likes ?? 0}
            </button>

            <button
              onClick={(e) => handleReact(e, 'dislike')}
              className={`btn btn-sm btn-link p-0 text-decoration-none d-flex align-items-center gap-1 ${
                reaction === 'dislike' ? 'text-dark fw-bold' : 'text-muted'
              }`}
            >
              <ThumbsDown size={14} />
              {post.reactions?.dislikes ?? 0}
            </button>

            <span className="d-flex align-items-center gap-1">
              <Eye size={14} />
              {post.views ?? 0}
            </span>
          </div>

          <ArrowUpRight size={16} className="text-muted" />
        </div>
      </div>
    </div>
  );
}