import ProtectedRoute from './ProtectedRoute.jsx';

function AdminRoute({ children }) {
  return <ProtectedRoute adminOnly>{children}</ProtectedRoute>;
}

export default AdminRoute;
