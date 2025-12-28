
import React from 'react';
import { SavedItem } from './types';

export const INITIAL_SAVED_ITEMS: SavedItem[] = [
  {
    id: '1',
    title: 'Identidade de Marca: Asas Sonoras',
    category: 'creative',
    content: 'A marca AngoSoundFly utiliza laranjas do pôr-do-sol e azuis profundos do Atlântico. O logótipo deve incorporar uma Palanca Negra Angolana estilizada com asas feitas de padrões de ondas de áudio.',
    timestamp: '2024-05-20T10:30:00Z'
  },
  {
    id: '2',
    title: 'Estratégia de Distribuição',
    category: 'business',
    content: 'Focar primeiro em voos domésticos dentro de Angola. Parceria com a TAAG para fornecer streaming exclusivo de alta resolução offline para passageiros.',
    timestamp: '2024-05-21T14:15:00Z'
  },
  {
    id: '3',
    title: 'Tecnologia de Compressão de Áudio',
    category: 'technical',
    content: 'Implementar um codec personalizado baseado em Opus que mantém a fidelidade em taxas de bits baixas para economizar largura de banda de satélite durante voos transcontinentais.',
    timestamp: '2024-05-22T09:00:00Z'
  },
  {
    id: '4',
    title: 'Campanha de Influenciadores',
    category: 'marketing',
    content: 'Colaborar com artistas locais de Kuduro e Semba para criar "Flight Mixes" apenas disponíveis via AngoSoundFly durante a descolagem.',
    timestamp: '2024-05-23T16:45:00Z'
  }
];

export const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
  ),
  Saved: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
  ),
  AIPilot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4 4 4-4 4-4-4Z"/><path d="M3.34 7a10 10 0 1 1 17.32 10"/><path d="m16 14-4-4-4 4 4 4 4-4Z"/><path d="M3.34 17a10 10 0 1 1 17.32-10"/></svg>
  ),
  Roadmap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Z"/><path d="M12 22V2"/><path d="M2 12h20"/></svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
  )
};
