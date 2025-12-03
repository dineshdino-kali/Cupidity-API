import { Router } from "express";
import * as Auth from "./auth.service";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const user = await Auth.registerUser(req.body);
    res.json({ user });
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { accessToken, user } = await Auth.loginUser(
      req.body.email,
      req.body.password
    );
    res.json({ accessToken, user });
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

export default router;
