import type { Post } from '@/lib/article/post'

export const topScorersPost = {
  category: 'Desporto',
  title: 'Quem marcou mais em cada Mundial?',
  summary:
    'Dos 13 golos de Just Fontaine aos empates de 1962 e 2010, a lista dos melhores marcadores mostra como o peso individual mudou.',
  date: '28 de julho de 2026',
  dataPeriod: '1930-2026',
  image: {
    alt: 'Mural com Pelé de costas a abraçar a Mona Lisa',
    credit: 'Jon Tyson',
    creditUrl: 'https://unsplash.com/@jontyson',
    src: '/images/publicacoes/melhores-marcadores-mundiais/world-cup-top-scorers-jon-tyson.jpg'
  },
  source: 'zerozero.pt',
  sourceUrl: 'https://www.zerozero.pt/competicao/mundial',
  slug: '/publicacoes/melhores-marcadores-mundiais',
  narrow: true
} satisfies Post

export type WorldCupTopScorer = {
  edition: number
  player: string
  nation: string
  flag: string
  matches: number
  goals: number
  goalsPerMatch: number
}

export const worldCupTopScorers: WorldCupTopScorer[] = [
  { edition: 1930, player: 'Guillermo Stábile', nation: 'Argentina', flag: '🇦🇷', matches: 4, goals: 8, goalsPerMatch: 2 },
  { edition: 1934, player: 'Oldřich Nejedlý', nation: 'Checoslováquia', flag: '🇨🇿', matches: 4, goals: 5, goalsPerMatch: 1.25 },
  { edition: 1938, player: 'Leônidas', nation: 'Brasil', flag: '🇧🇷', matches: 4, goals: 7, goalsPerMatch: 1.75 },
  { edition: 1950, player: 'Ademir', nation: 'Brasil', flag: '🇧🇷', matches: 6, goals: 9, goalsPerMatch: 1.5 },
  { edition: 1954, player: 'Sándor Kocsis', nation: 'Hungria', flag: '🇭🇺', matches: 5, goals: 11, goalsPerMatch: 2.2 },
  { edition: 1958, player: 'Just Fontaine', nation: 'França', flag: '🇫🇷', matches: 6, goals: 13, goalsPerMatch: 2.17 },
  { edition: 1962, player: 'Flórián Albert', nation: 'Hungria', flag: '🇭🇺', matches: 3, goals: 4, goalsPerMatch: 1.33 },
  { edition: 1962, player: 'Garrincha', nation: 'Brasil', flag: '🇧🇷', matches: 6, goals: 4, goalsPerMatch: 0.67 },
  { edition: 1962, player: 'Vavá', nation: 'Brasil', flag: '🇧🇷', matches: 6, goals: 4, goalsPerMatch: 0.67 },
  { edition: 1962, player: 'Valentin Ivanov', nation: 'União Soviética', flag: '🇸🇺', matches: 4, goals: 4, goalsPerMatch: 1 },
  { edition: 1962, player: 'Dražan Jerković', nation: 'Jugoslávia', flag: '🇾🇺', matches: 6, goals: 4, goalsPerMatch: 0.67 },
  { edition: 1962, player: 'Leonel Sánchez', nation: 'Chile', flag: '🇨🇱', matches: 6, goals: 4, goalsPerMatch: 0.67 },
  { edition: 1966, player: 'Eusébio', nation: 'Portugal', flag: '🇵🇹', matches: 6, goals: 9, goalsPerMatch: 1.5 },
  { edition: 1970, player: 'Gerd Müller', nation: 'Alemanha Ocidental', flag: '🇩🇪', matches: 6, goals: 10, goalsPerMatch: 1.67 },
  { edition: 1974, player: 'Grzegorz Lato', nation: 'Polónia', flag: '🇵🇱', matches: 7, goals: 7, goalsPerMatch: 1 },
  { edition: 1978, player: 'Mario Kempes', nation: 'Argentina', flag: '🇦🇷', matches: 7, goals: 6, goalsPerMatch: 0.86 },
  { edition: 1982, player: 'Paolo Rossi', nation: 'Itália', flag: '🇮🇹', matches: 7, goals: 6, goalsPerMatch: 0.86 },
  { edition: 1986, player: 'Gary Lineker', nation: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', matches: 5, goals: 6, goalsPerMatch: 1.2 },
  { edition: 1990, player: 'Salvatore Schillaci', nation: 'Itália', flag: '🇮🇹', matches: 7, goals: 6, goalsPerMatch: 0.86 },
  { edition: 1994, player: 'Oleg Salenko', nation: 'Rússia', flag: '🇷🇺', matches: 3, goals: 6, goalsPerMatch: 2 },
  { edition: 1994, player: 'Hristo Stoichkov', nation: 'Bulgária', flag: '🇧🇬', matches: 7, goals: 6, goalsPerMatch: 0.86 },
  { edition: 1998, player: 'Davor Šuker', nation: 'Croácia', flag: '🇭🇷', matches: 7, goals: 6, goalsPerMatch: 0.86 },
  { edition: 2002, player: 'Ronaldo', nation: 'Brasil', flag: '🇧🇷', matches: 7, goals: 8, goalsPerMatch: 1.14 },
  { edition: 2006, player: 'Miroslav Klose', nation: 'Alemanha', flag: '🇩🇪', matches: 7, goals: 5, goalsPerMatch: 0.71 },
  { edition: 2010, player: 'Thomas Müller', nation: 'Alemanha', flag: '🇩🇪', matches: 6, goals: 5, goalsPerMatch: 0.83 },
  { edition: 2010, player: 'David Villa', nation: 'Espanha', flag: '🇪🇸', matches: 7, goals: 5, goalsPerMatch: 0.71 },
  { edition: 2010, player: 'Wesley Sneijder', nation: 'Países Baixos', flag: '🇳🇱', matches: 7, goals: 5, goalsPerMatch: 0.71 },
  { edition: 2010, player: 'Diego Forlán', nation: 'Uruguai', flag: '🇺🇾', matches: 7, goals: 5, goalsPerMatch: 0.71 },
  { edition: 2014, player: 'James Rodríguez', nation: 'Colômbia', flag: '🇨🇴', matches: 5, goals: 6, goalsPerMatch: 1.2 },
  { edition: 2018, player: 'Harry Kane', nation: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', matches: 6, goals: 6, goalsPerMatch: 1 },
  { edition: 2022, player: 'Kylian Mbappé', nation: 'França', flag: '🇫🇷', matches: 7, goals: 8, goalsPerMatch: 1.14 },
  { edition: 2026, player: 'Kylian Mbappé', nation: 'França', flag: '🇫🇷', matches: 8, goals: 10, goalsPerMatch: 1.25 }
]
