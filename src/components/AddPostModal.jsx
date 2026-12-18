import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { X } from 'lucide-react';
import { addPost } from '../redux/slices/postSlice';

export default function AddPostModal({ show, onClose }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    dispatch(addPost({ title: title.trim(), body: body.trim(), tags }));

    setTitle('');
    setBody('');
    setTagsInput('');
    onClose();
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-bottom">
            <h2 className="h5 modal-title fw-bold mb-0">Add New Post</h2>
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4 d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-semibold">Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter post title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label small fw-semibold">Content</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write your post..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label small fw-semibold">
                  Tags <span className="text-muted fw-normal">(comma separated)</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. tech, react, news"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer border-top">
              <button
                type="button"
                className="btn btn-outline-dark btn-sm"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-dark btn-sm px-3">
                Publish Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}