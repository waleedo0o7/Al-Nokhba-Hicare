import type { Access, CollectionConfig, FieldAccess } from "payload";

const isAdmin: Access = ({ req: { user } }) => {
  return Boolean(user && user.role === "admin");
};

const isAdminField: FieldAccess = ({ req: { user } }) => {
  return Boolean(user && user.role === "admin");
};

const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) {
    return false;
  }

  if (user.role === "admin") {
    return true;
  }

  return {
    id: {
      equals: user.id,
    },
  };
};

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  access: {
    admin: ({ req: { user } }) =>
      Boolean(user && (user.role === "admin" || user.role === "editor")),
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  fields: [
    {
      name: "name",
      type: "text",
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      options: [
        {
          label: "Admin",
          value: "admin",
        },
        {
          label: "Editor",
          value: "editor",
        },
      ],
      access: {
        update: isAdminField,
      },
    },
  ],
};
