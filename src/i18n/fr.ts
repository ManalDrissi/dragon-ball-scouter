import type en from './en'

const fr: typeof en = {
  nav: {
    fighters: 'Combattants',
    squad: 'Équipe',
    language: 'Langue',
  },
  fighters: {
    title: 'Choisissez votre combattant',
    ki: 'Ki',
    unknown: 'Inconnu',
    loading: 'Chargement des combattants...',
    error: "Les combattants n'ont pas pu être chargés.",
    retry: 'Réessayer',
    search: 'Rechercher par nom',
    race: 'Race',
    allRaces: 'Toutes les races',
    empty: 'Aucun combattant trouvé.',
  },
  detail: {
    back: 'Retour aux combattants',
    loading: 'Chargement du combattant...',
    error: "Le combattant n'a pas pu être chargé.",
    notFound: "Ce combattant n'existe pas",
    maxKi: 'Ki maximum',
    planet: 'Planète',
    description: 'Description',
    spanish: 'Texte original en espagnol',
    transformations: 'Transformations',
  },
  squad: {
    title: 'Mon équipe',
    fighters: 'combattants',
    empty: 'Vide',
  },
  races: {
    Saiyan: 'Saiyan',
    Human: 'Humain',
    Namekian: 'Namek',
    Android: 'Androïde',
    'Frieza Race': 'Race de Freezer',
    'Jiren Race': 'Race de Jiren',
    Majin: 'Majin',
    God: 'Dieu',
    Angel: 'Ange',
    Evil: 'Maléfique',
    Nucleico: 'Nucleico',
    'Nucleico benigno': 'Nucleico benigno',
    Unknown: 'Inconnue',
  },
  notFound: {
    title: 'Page introuvable',
    text: "Il n'y a rien à cette adresse.",
    back: 'Retour aux combattants',
  },
}

export default fr
