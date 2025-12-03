import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../../models/user.model";

interface RegisterUserData {
  email: string;
  password: string;
  [key: string]: any;
}

export const registerUser = async (data: RegisterUserData) => {
  const user = await User.findOne({ email: data.email });
  if (user) throw "User already exists";

  const hash = await bcrypt.hash(data.password, 10);

  const newUser = await User.create({
    ...data,
    password: hash,
  });

  return newUser;
};

export const loginUser = async (email: any, password: any) => {
  const user = await User.findOne({ email });

  if (!user) throw "User not found";

  if (!user.password || typeof user.password !== "string") throw "Invalid credentials";
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw "Invalid credentials";

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "4h" }
  );

  return { accessToken, user };
};
