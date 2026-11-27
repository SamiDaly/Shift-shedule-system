export type RegisterState = {
  success: boolean;
  message: string;
  errors?: {
    companyName?: string[];
    name?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
};
