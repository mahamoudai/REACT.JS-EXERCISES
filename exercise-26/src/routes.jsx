import { createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Home from './components/Home.jsx';
import CreatePost from './components/CreatePost.jsx';
import Login from './components/Login.jsx';
import NotFound from './components/NotFound.jsx';
import PostDetail from './components/PostDetail.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'create',
        element: (
          <ProtectedRoute>
            <CreatePost />
          </ProtectedRoute>
        ),
      },
      { path: 'posts/:postId', element: <PostDetail /> },
      { path: 'login', element: <Login /> },
    ],
  },
]);