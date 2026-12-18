import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const BASE_URL = 'https://dummyjson.com/posts';

// Fetch paginated posts, search query, or tag filter
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async ({ limit = 9, skip = 0, search = '', tag = '' }, { rejectWithValue }) => {
    try {
      let url = `${BASE_URL}?limit=${limit}&skip=${skip}`;
      if (search.trim()) {
        url = `${BASE_URL}/search?q=${encodeURIComponent(search.trim())}&limit=${limit}&skip=${skip}`;
      } else if (tag) {
        url = `${BASE_URL}/tag/${encodeURIComponent(tag)}?limit=${limit}&skip=${skip}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch posts');
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Fetch available tags
export const fetchTags = createAsyncThunk(
  'posts/fetchTags',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/tag-list`);
      if (!res.ok) throw new Error('Failed to fetch tags');
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Fetch comments for a selected post
export const fetchComments = createAsyncThunk(
  'posts/fetchComments',
  async (postId, { rejectWithValue }) => {
    try {
      const res = await fetch(`${BASE_URL}/${postId}/comments`);
      if (!res.ok) throw new Error('Failed to fetch comments');
      const data = await res.json();
      return data.comments || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    total: 0,
    tags: [],
    comments: [],
    status: 'idle',
    commentsStatus: 'idle',
    error: null,
    selectedTag: '',
    searchQuery: '',
    page: 1,
    limit: 9,
    selectedPost: null,
    userReactions: {}, // { [postId]: 'like' | 'dislike' }
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.selectedTag = '';
      state.page = 1;
    },
    setSelectedTag: (state, action) => {
      state.selectedTag = action.payload;
      state.searchQuery = '';
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSelectedPost: (state, action) => {
      state.selectedPost = action.payload;
      if (!action.payload) {
        state.comments = [];
        state.commentsStatus = 'idle';
      }
    },
    addPost: (state, action) => {
      const { title, body, tags } = action.payload;
      const newPost = {
        id: Date.now(),
        title,
        body,
        tags: tags.length > 0 ? tags : ['general'],
        reactions: { likes: 0, dislikes: 0 },
        views: 0,
        userId: 1,
      };
      state.items.unshift(newPost);
      state.total += 1;
    },
    toggleReaction: (state, action) => {
      const { postId, type } = action.payload; // type: 'like' | 'dislike'
      const prev = state.userReactions[postId];
      const targetPost = state.items.find((p) => p.id === postId);

      const applyUpdate = (post) => {
        if (!post || !post.reactions) return;
        if (prev === type) {
          post.reactions[type === 'like' ? 'likes' : 'dislikes'] -= 1;
        } else {
          if (prev) {
            post.reactions[prev === 'like' ? 'likes' : 'dislikes'] -= 1;
          }
          post.reactions[type === 'like' ? 'likes' : 'dislikes'] += 1;
        }
      };

      applyUpdate(targetPost);
      if (state.selectedPost && state.selectedPost.id === postId) {
        applyUpdate(state.selectedPost);
      }

      if (prev === type) {
        delete state.userReactions[postId];
      } else {
        state.userReactions[postId] = type;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.posts || [];
        state.total = action.payload.total || 0;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Something went wrong';
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.tags = action.payload || [];
      })
      .addCase(fetchComments.pending, (state) => {
        state.commentsStatus = 'loading';
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.commentsStatus = 'succeeded';
        state.comments = action.payload;
      })
      .addCase(fetchComments.rejected, (state) => {
        state.commentsStatus = 'failed';
        state.comments = [];
      });
  },
});

export const {
  setSearchQuery,
  setSelectedTag,
  setPage,
  setSelectedPost,
  addPost,
  toggleReaction,
} = postSlice.actions;

export default postSlice.reducer;