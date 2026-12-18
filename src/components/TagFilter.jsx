import { useDispatch, useSelector } from 'react-redux';
import { setSelectedTag } from '../redux/slices/postSlice';

export default function TagFilter() {
  const dispatch = useDispatch();
  const { tags, selectedTag } = useSelector((state) => state.posts);

  const visibleTags = tags.slice(0, 14);

  return (
    <div className="d-flex flex-wrap align-items-center gap-2 py-4">
      <button
        onClick={() => dispatch(setSelectedTag(''))}
        className={`btn btn-sm rounded-pill px-3 ${
          selectedTag === '' ? 'btn-dark' : 'btn-outline-dark'
        }`}
      >
        All
      </button>
      {visibleTags.map((tag) => (
        <button
          key={tag}
          onClick={() => dispatch(setSelectedTag(tag))}
          className={`btn btn-sm rounded-pill px-3 text-capitalize ${
            selectedTag === tag ? 'btn-dark' : 'btn-outline-dark'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}