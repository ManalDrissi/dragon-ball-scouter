import type en from './en'

const fr: typeof en = {
  nav: {
    fighters: 'Combattants',
    language: 'Langue',
  },
  fighters: {
    title: 'Choisissez votre combattant',
    ki: 'Ki',
    unknown: 'Inconnu',
    loading: 'Chargement des combattants...',
    error: "Les combattants n'ont pas pu être chargés.",
    retry: 'Réessayer',
  },
  notFound: {
    title: 'Page introuvable',
    text: "Il n'y a rien à cette adresse.",
    back: 'Retour aux combattants',
  },
}

export default fr
