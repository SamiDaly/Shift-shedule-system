export type UserRole = "Admin" | "Employee";

export type UserStatus = "Pending" | "Active" | "Inactive";

export type UserType = {
  id: string;
  companyId: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
};
