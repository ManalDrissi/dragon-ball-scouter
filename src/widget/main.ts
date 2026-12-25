import { defineCustomElement } from 'vue'
import FighterCard from './FighterCard.ce.vue'

customElements.define('fighter-card', defineCustomElement(FighterCard))
