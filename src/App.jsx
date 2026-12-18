import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchPosts, fetchTags, setPage } from './redux/slices/postSlice';
import Header from './components/Header';
import TagFilter from './components/TagFilter';
import PostCard from './components/PostCard';
import PostModal from './components/PostModal';
import AddPostModal from './components/AddPostModal';

export default function App() {
  const dispatch = useDispatch();
  const [showAddModal, setShowAddModal] = useState(false);
  const { items, total, status, error, page, limit, searchQuery, selectedTag } =
    useSelector((state) => state.posts);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  useEffect(() => {
    dispatch(fetchTags());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchPosts({
        limit,
        skip: (page - 1) * limit,
        search: searchQuery,
        tag: selectedTag,
      })
    );
  }, [dispatch, limit, page, searchQuery, selectedTag]);

  return (
    <div className="min-vh-100 bg-light text-dark">
      <Header onOpenAddModal={() => setShowAddModal(true)} />

      <main className="container pb-5">
        <TagFilter />

        {status === 'loading' && (
          <div className="text-center py-5">
            <div className="spinner-border text-dark" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {status === 'failed' && (
          <div className="alert alert-danger my-4 text-center" role="alert">
            Could not load posts: {error}
          </div>
        )}

        {status === 'succeeded' && items.length === 0 && (
          <div className="card my-4 p-5 text-center text-muted">
            No posts found matching your filter.
          </div>
        )}

        {status === 'succeeded' && items.length > 0 && (
          <>
            <div className="row g-4">
              {items.map((post) => (
                <div key={post.id} className="col-12 col-md-6 col-lg-4">
                  <PostCard post={post} />
                </div>
              ))}
            </div>

            <div className="d-flex align-items-center justify-content-center gap-3 mt-5">
              <button
                onClick={() => dispatch(setPage(Math.max(1, page - 1)))}
                disabled={page === 1}
                className="btn btn-outline-dark btn-sm d-flex align-items-center gap-1"
              >
                <ChevronLeft size={16} />
                Prev
              </button>

              <span className="small fw-medium text-muted">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => dispatch(setPage(Math.min(totalPages, page + 1)))}
                disabled={page >= totalPages}
                className="btn btn-outline-dark btn-sm d-flex align-items-center gap-1"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </>
        )}
      </main>

      <PostModal />
      <AddPostModal
        show={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  );
}