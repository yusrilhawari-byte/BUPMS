"use client";

import { useCallback, useEffect, useState } from "react";

import { activateUser } from "@/features/identity/application/activate-user";
import { assignRole } from "@/features/identity/application/assign-role";
import { changeDepartment } from "@/features/identity/application/change-department";
import { changePlant } from "@/features/identity/application/change-plant";
import { createUser } from "@/features/identity/application/create-user";
import { currentUser } from "@/features/identity/application/authenticate";
import { deactivateUser } from "@/features/identity/application/deactivate-user";
import { listUsers } from "@/features/identity/application/list-users";
import { loadUser } from "@/features/identity/application/load-user";
import { refreshSession } from "@/features/identity/application/authenticate";
import { removeRole } from "@/features/identity/application/remove-role";
import { signIn, signOut } from "@/features/identity/application/authenticate";
import { updateUser } from "@/features/identity/application/update-user";
import { DEMO_CURRENT_USER_ID } from "@/features/identity/constants/identity-config";
import type { User } from "@/features/identity/domain/user";
import type {
  ActivateUserInput,
  AssignRoleInput,
  ChangeDepartmentInput,
  ChangePlantInput,
  CreateUserInput,
  DeactivateUserInput,
  RemoveRoleInput,
  SignInInput,
  UpdateUserInput,
  UserListFilter,
  UserListSort,
} from "@/features/identity/types";

export function useIdentity(initialUserId: string = DEMO_CURRENT_USER_ID) {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUserState, setCurrentUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const loadUsers = useCallback(
    async (filter?: UserListFilter, sort: UserListSort = "updated-desc") => {
      setLoading(true);
      setError(null);

      const result = await listUsers(filter, sort);
      if (result.success && result.data) {
        setUsers(result.data.users);
      } else {
        setError(result.message);
      }

      setLoading(false);
      return result;
    },
    []
  );

  const loadUserById = useCallback(async (userId: string) => {
    setLoading(true);
    setError(null);

    const result = await loadUser(userId);
    if (result.success && result.data) {
      setCurrentUserState(result.data);
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, []);

  const createUserAction = useCallback(async (input: CreateUserInput) => {
    setLoading(true);
    setError(null);

    const result = await createUser(input);
    if (result.success) {
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const updateUserAction = useCallback(async (input: UpdateUserInput) => {
    setLoading(true);
    setError(null);

    const result = await updateUser(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const deactivateUserAction = useCallback(async (input: DeactivateUserInput) => {
    setLoading(true);
    setError(null);

    const result = await deactivateUser(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const activateUserAction = useCallback(async (input: ActivateUserInput) => {
    setLoading(true);
    setError(null);

    const result = await activateUser(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const assignRoleAction = useCallback(async (input: AssignRoleInput) => {
    setLoading(true);
    setError(null);

    const result = await assignRole(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const removeRoleAction = useCallback(async (input: RemoveRoleInput) => {
    setLoading(true);
    setError(null);

    const result = await removeRole(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const changePlantAction = useCallback(async (input: ChangePlantInput) => {
    setLoading(true);
    setError(null);

    const result = await changePlant(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const changeDepartmentAction = useCallback(async (input: ChangeDepartmentInput) => {
    setLoading(true);
    setError(null);

    const result = await changeDepartment(input);
    if (result.success && result.data) {
      setCurrentUserState((prev) => (prev?.id === result.data!.id ? result.data! : prev));
      await loadUsers();
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, [loadUsers]);

  const signInAction = useCallback(async (input: SignInInput) => {
    setLoading(true);
    setError(null);

    const result = await signIn(input);
    if (result.success && result.data) {
      setCurrentUserState(result.data.user);
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, []);

  const signOutAction = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await signOut();
    if (result.success) {
      setCurrentUserState(null);
    } else {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, []);

  const refreshSessionAction = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await refreshSession();
    if (!result.success) {
      setError(result.message);
    }

    setLoading(false);
    return result;
  }, []);

  const loadCurrentUser = useCallback(async () => {
    const result = await currentUser();
    if (result.success && result.data) {
      setCurrentUserState(result.data);
    }
    return result;
  }, []);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void loadUsers();
    void loadUserById(initialUserId);
  }, [hydrated, initialUserId, loadUserById, loadUsers]);

  return {
    users,
    currentUser: currentUserState,
    loading,
    error,
    hydrated,
    loadUsers,
    loadUser: loadUserById,
    loadCurrentUser,
    createUser: createUserAction,
    updateUser: updateUserAction,
    deactivateUser: deactivateUserAction,
    activateUser: activateUserAction,
    assignRole: assignRoleAction,
    removeRole: removeRoleAction,
    changePlant: changePlantAction,
    changeDepartment: changeDepartmentAction,
    signIn: signInAction,
    signOut: signOutAction,
    refreshSession: refreshSessionAction,
  };
}
