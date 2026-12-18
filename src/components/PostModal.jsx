import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, ThumbsUp, ThumbsDown, Eye, MessageSquare } from 'lucide-react';
import {
  fetchComments,
  setSelectedPost,
  toggleReaction,
} from '../redux/slices/postSlice';

export default function PostModal() {
  const dispatch = useDispatch();
  const { selectedPost, comments, commentsStatus, userReactions } = useSelector(
    (state) => state.posts
  );

  useEffect(() => {
    if (selectedPost?.id) {
      dispatch(fetchComments(selectedPost.id));
    }
  }, [selectedPost?.id, dispatch]);

  if (!selectedPost) return null;

  const reaction = userReactions[selectedPost.id];

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={() => dispatch(setSelectedPost(null))}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-bottom">
            <div className="d-flex flex-wrap gap-1">
              {selectedPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="badge bg-light text-dark border fw-normal text-capitalize"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={() => dispatch(setSelectedPost(null))}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <div className="modal-body p-4">
            <h2 className="h4 fw-bold text-dark mb-3">{selectedPost.title}</h2>
            <p className="text-secondary lh-lg mb-4" style={{ whiteSpace: 'pre-line' }}>
              {selectedPost.body}
            </p>

            <div className="d-flex align-items-center gap-2 border-top border-bottom py-3 mb-4">
              <button
                onClick={() =>
                  dispatch(toggleReaction({ postId: selectedPost.id, type: 'like' }))
                }
                className={`btn btn-sm d-flex align-items-center gap-1 ${
                  reaction === 'like' ? 'btn-dark' : 'btn-outline-dark'
                }`}
              >
                <ThumbsUp size={14} />
                {selectedPost.reactions?.likes ?? 0}
              </button>

              <button
                onClick={() =>
                  dispatch(
                    toggleReaction({ postId: selectedPost.id, type: 'dislike' })
                  )
                }
                className={`btn btn-sm d-flex align-items-center gap-1 ${
                  reaction === 'dislike' ? 'btn-dark' : 'btn-outline-dark'
                }`}
              >
                <ThumbsDown size={14} />
                {selectedPost.reactions?.dislikes ?? 0}
              </button>

              <span className="ms-auto text-muted small d-flex align-items-center gap-1">
                <Eye size={14} />
                {selectedPost.views ?? 0} views
              </span>
            </div>

            <h3 className="h6 fw-bold text-dark d-flex align-items-center gap-2 mb-3">
              <MessageSquare size={16} />
              Comments ({comments.length})
            </h3>

            {commentsStatus === 'loading' && (
              <p className="text-muted small">Loading comments...</p>
            )}

            {commentsStatus === 'succeeded' && comments.length === 0 && (
              <p className="text-muted small">No comments yet.</p>
            )}

            {commentsStatus === 'succeeded' && comments.length > 0 && (
              <div className="d-flex flex-column gap-2">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-3 bg-light border rounded-3"
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="small fw-bold text-dark">
                        @{comment.user?.username || 'reader'}
                      </span>
                      <span className="small text-muted">
                        {comment.likes ?? 0} likes
                      </span>
                    </div>
                    <p className="small text-secondary mb-0">{comment.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}