import orgData from "../data/org.json";
import type { Role } from "../types/Role";

export function getRoles() {
  return orgData;
}

export function getRoleById(roleId: string): Role {
  const foundRole = orgData.find((r) => r.id === roleId);

  if (!foundRole) {
    throw new Error(`Failed to fetch role with ID ${roleId}`);
  }

  return foundRole;
}

export async function createRole(role: Role) {
  orgData.push(role);
  return role;
}

export async function updateRole(role: Role) {
  const index = orgData.findIndex((r) => r.id === role.id);

  if (index === -1) {
    throw new Error(`Failed to update role with ID ${role.id}`);
  }

  orgData[index] = role;
  return orgData[index];
}

export async function deleteRole(roleId: string) {
  const index = orgData.findIndex((r) => r.id === roleId);

  if (index === -1) {
    throw new Error(`Failed to delete role with ID ${roleId}`);
  }

  orgData.splice(index, 1);
}
