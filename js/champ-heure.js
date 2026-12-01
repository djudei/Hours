// Choix d'une heure en deux listes (heures | minutes), à la place du champ « heure » du téléphone :
// plus lisible, pas de clavier, et les minutes dans l'ordre 00, 15, 30, 45.
import { h } from './dom.js';

export const MINUTES_PROPOSEES = ['00', '15', '30', '45'];

/**
 * Minutes à proposer pour une valeur « HH:MM » : 00, 15, 30, 45, plus la minute actuelle
 * si elle tombe entre deux (créneau ancien), pour ne jamais la changer sans le dire.
 */
export function optionsMinutes(valeur) {
  const minute = String(valeur || '').split(':')[1];
  if (!minute || MINUTES_PROPOSEES.includes(minute)) return MINUTES_PROPOSEES;
  return [...MINUTES_PROPOSEES, minute].sort();
}

/**
 * Élément avec une propriété `value` (« HH:MM ») et un événement « input » à chaque changement,
 * comme un champ classique. `id` est posé sur la liste des heures (pour le <label for>).
 */
export function champHeure(id, valeur, libelle) {
  const [hh = '09', mm = '00'] = String(valeur || '').split(':');
  const liste = (attributs, choix, actuel) => h('select', attributs,
    choix.map((v) => h('option', { value: v, selected: v === actuel }, v)));
  const heures = liste({ id, class: 'heure-liste', 'aria-label': `${libelle} : heure` },
    Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')), hh);
  const minutes = liste({ class: 'heure-liste', 'aria-label': `${libelle} : minutes` }, optionsMinutes(valeur), mm);
  const champ = h('span', { class: 'champ-heure' },
    heures, h('span', { class: 'heure-separateur', 'aria-hidden': 'true' }, ':'), minutes);
  Object.defineProperty(champ, 'value', {
    get: () => `${heures.value}:${minutes.value}`,
    set: (v) => {
      const [a, b] = String(v).split(':');
      heures.value = a;
      minutes.value = b;
    },
  });
  // Les listes envoient déjà « input » qui remonte jusqu'au champ : rien d'autre à faire.
  return champ;
}
