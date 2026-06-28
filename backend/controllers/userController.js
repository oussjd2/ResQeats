import crypto from "crypto";
import User from "../models/user.js";

const HASH_ITERATIONS = 100000;
const HASH_KEY_LENGTH = 64;
const HASH_DIGEST = "sha512";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, HASH_ITERATIONS, HASH_KEY_LENGTH, HASH_DIGEST)
    .toString("hex");

  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  if (!password || !storedPassword || !storedPassword.includes(":")) {
    return false;
  }

  const [salt, storedHash] = storedPassword.split(":");
  const candidateHash = crypto
    .pbkdf2Sync(password, salt, HASH_ITERATIONS, HASH_KEY_LENGTH, HASH_DIGEST)
    .toString("hex");

  return crypto.timingSafeEqual(
    Buffer.from(storedHash, "hex"),
    Buffer.from(candidateHash, "hex")
  );
}

function toPublicUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    phoneNumber: user.phoneNumber,
    adresse: user.adresse,
  };
}

export async function signin(req, res) {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user || !verifyPassword(req.body.password, user.password)) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    return res.status(200).json(toPublicUser(user));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function signup(req, res) {
  try {
    const newUser = await User.create({
      username: req.body.username,
      password: hashPassword(req.body.password),
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      adresse: req.body.adresse,
    });

    return res.status(201).json(toPublicUser(newUser));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function putOnce(req, res) {
  try {
    const newUser = {
      username: req.body.username,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      adresse: req.body.adresse,
    };

    if (req.body.password) {
      newUser.password = hashPassword(req.body.password);
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, newUser, {
      new: true,
    });

    return res.status(200).json(toPublicUser(updatedUser));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export function getAllUsers(req, res) {
  User.find({})
    .then((users) => {
      res.status(200).json(users.map(toPublicUser));
    })
    .catch((err) => {
      res.status(500).json({ error: err.message });
    });
}
