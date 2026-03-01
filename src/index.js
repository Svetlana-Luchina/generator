import Team from './js/Team';
import Character from './js/Character';

const team = new Team();
team.add(new Character('Лучник', 'Bowman'));
team.add(new Character('Мечник', 'Swordsman'));

for (const character of team) {
  console.log(character.name);
}