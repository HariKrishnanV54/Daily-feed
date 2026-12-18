import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Newspaper, X, Plus } from 'lucide-react';
import { setSearchQuery } from '../redux/slices/postSlice';

export default function Header({ onOpenAddModal }) {
  const dispatch = useDispatch();
  const { searchQuery } = useSelector((state) => state.posts);
  const [inputValue, setInputValue] = useState(searchQuery);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== searchQuery) {
        dispatch(setSearchQuery(inputValue));
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [inputValue, searchQuery, dispatch]);

  return (
    <header className="sticky-top bg-white border-bottom py-3">
      <div className="container d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-2">
          <div className="bg-dark text-white rounded d-flex align-items-center justify-content-center p-2">
            <Newspaper size={20} />
          </div>
          <div>
            <h1 className="h5 mb-0 fw-bold text-dark">The Daily Feed</h1>
            <small className="text-muted">Stories, ideas &amp; discussions</small>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2">
          <div className="input-group" style={{ maxWidth: '280px' }}>
            <span className="input-group-text bg-light border-end-0">
              <Search size={16} className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control bg-light border-start-0"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search posts..."
            />
            {inputValue && (
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setInputValue('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <button
            onClick={onOpenAddModal}
            className="btn btn-dark d-flex align-items-center gap-1 text-nowrap"
          >
            <Plus size={16} />
            New Post
          </button>
        </div>
      </div>
    </header>
  );
}