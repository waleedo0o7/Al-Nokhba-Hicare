import type { Access, FieldAccess } from "payload";

export const isAuthenticated: Access = ({ req: { user } }) => Boolean(user);

export const isAdmin: Access = ({ req: { user } }) => user?.role === "admin";

export const isAdminOrEditor: Access = ({ req: { user } }) =>
  user?.role === "admin" || user?.role === "editor";

export const publishedOrAuthenticated: Access = ({ req: { user } }) => {
  if (user) {
    return true;
  }

  return {
    _status: {
      equals: "published",
    },
  };
};

export const isAdminField: FieldAccess = ({ req: { user } }) =>
  user?.role === "admin";

export const isAdminOrEditorField: FieldAccess = ({ req: { user } }) =>
  user?.role === "admin" || user?.role === "editor";
