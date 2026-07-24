// Components
export { LoginForm } from "./components/login-form";
export { LoginCard } from "./components/login-card";
export { LoginHeader } from "./components/login-header";
export { LoginMeta } from "./components/login-meta";
export { UserAvatar } from "./components/user-avatar";
export { ProfileCard } from "./components/profile-card";
export { RoleBadge } from "./components/role-badge";
export { PermissionBadge } from "./components/permission-badge";
export { UserTable } from "./components/user-table";
export { UserForm } from "./components/user-form";
export { UserDetail } from "./components/user-detail";
export { EmptyState } from "./components/empty-state";
export { LoadingState } from "./components/loading-state";
export { AccountSettingsForm } from "./components/account-settings-form";
export { ProtectedContent, RequireUserManage } from "./components/protected-content";

// Pages
export { ProfilePage } from "./pages/profile-page";
export { AccountSettingsPage } from "./pages/account-settings-page";
export { UsersListPage } from "./pages/users-list-page";
export { UserNewPage } from "./pages/user-new-page";
export { UserDetailPage } from "./pages/user-detail-page";
export { UnauthorizedPage } from "./pages/unauthorized-page";
export { ForbiddenPage } from "./pages/forbidden-page";
export { LogoutPage } from "./pages/logout-page";

// Hooks
export {
  useAuth,
  useSession,
  usePermission,
  useUser,
  useLoginForm,
} from "./hooks";

// Providers & Context
export { AuthProvider } from "./providers/auth-provider";
export { AuthContext } from "./context/auth-context";

// Services — Public API
export { authService, userService } from "./services";

// Guards & Middleware
export {
  isPublicRoute,
  canAccessRoute,
  permissionGuard,
  roleGuard,
} from "./guards";
export { evaluateAuthRequest } from "./middleware";

// Validators & Schemas
export {
  validateLogin,
  validateUser,
  validateProfile,
  validatePasswordChange,
  validateAccountSettings,
  loginSchema,
  userSchema,
  profileSchema,
} from "./validators";

// Constants & Types
export * from "./constants";
export * from "./types";

// Utils
export {
  hasPermission,
  hasRole,
  canManageUsers,
  allAuthRoles,
} from "./utils/permissions";
