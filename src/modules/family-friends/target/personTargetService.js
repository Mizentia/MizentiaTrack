import { updatePerson } from '../people/personRepository.js';

export function setPersonMonthlyTarget(personId, monthlyTarget) {
  return updatePerson(personId, { monthlyTarget });
}
