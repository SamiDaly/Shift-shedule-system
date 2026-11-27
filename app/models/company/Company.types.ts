export type CompanyStatus = "Active" | "Inactive";

export type CompanyType = {
  id: string;
  name: string;
  status: CompanyStatus;
  createdAt: Date;
};
