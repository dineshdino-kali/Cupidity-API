import Admin from "../models/Admin";

export const getAdminByEmail = async (email: string) => {
  return Admin.findOne({ email });
};
