import Character from "../Character";
import Team from "../basic";


test("typeof", () => {
  const team = new Team;
  expect(typeof team).toBe("object");
});

test("add method throws an error", () => {
  const team = new Team;
  team.members = new Set(["Zombie", "Deadman", "Snowman"]);
  expect(() => team.add("Zombie")).toThrow("Такой персонаж уже есть в команде");
});

test("add method adds a character", () => {
  const team = new Team;
  team.add("Magician");
  expect(team.members).toEqual(new Set(["Magician"]));
});

test("addAll method", () => {
  const team = new Team;
  const newCharacters = new Set(["Zombie", "Deadman", "Snowman", "Zombie"]);
  team.addAll(...newCharacters);
  expect(team.members).toEqual(new Set(["Zombie", "Deadman", "Snowman"]));
});


test("toArray method", () => {
  const team = new Team;
  team.members = new Set(["Zombie", "Deadman", "Snowman", "Zombie"]);
  const result = team.toArray();
  expect(result).toEqual(["Zombie", "Deadman", "Snowman"]);
});
