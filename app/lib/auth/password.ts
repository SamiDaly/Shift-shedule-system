import bcrypt from "bcrypt";

/* password: string – funktionen tar emot lösenordet.
saltRounds = 10 – kostnadsnivån för bcrypt.
await bcrypt.hash() – väntar på att hashningen blir klar.
return hash – skickar tillbaka den färdiga hashen.
*/

const saltRounds = 12;

export async function hashPassword(password: string) {
  const hash = await bcrypt.hash(password, saltRounds);

  return hash;
}

export async function comparePassword(password: string, hashedPassword: string) {
  const isMatch = await bcrypt.compare(password, hashedPassword);

  return isMatch;
}
