import bcrypt from "bcryptjs";

const password = "123456";

const hashPassword = async () => {
  const hashed = await bcrypt.hash(password, 10);
  console.log(hashed);
};

hashPassword();
