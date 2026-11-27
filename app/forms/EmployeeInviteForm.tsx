export default function EmployeeInviteForm() {
  return (
    <>
      <section>
        <form>
          <label htmlFor="firstname">Name</label>
          <input type="text" id="firstname" name="firstname" required />

          <label htmlFor="lastname">Last Name</label>
          <input type="text" id="lastname" name="lastname" required />

          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            placeholder="070-123-4567"
            required
          />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <p>Gender</p>
          <input type="radio" id="male" name="gender" value="man" />
          <label htmlFor="male">Man</label>
          <input type="radio" id="female" name="gender" value="kvinna" />
          <label htmlFor="female">Women</label>

          <label htmlFor="age">Age</label>
          <input type="number" id="age" name="age" min="1" max="120" />

          <button type="submit">Sign Up and accept conditions</button>
        </form>
      </section>
    </>
  );
}
