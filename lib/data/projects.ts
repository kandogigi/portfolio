// დაამატე ან შეცვალე პროექტები აქ. github და demo ბმულები დატოვე ცარიელი (""),
// სანამ რეალური ბმული არ გექნება — ღილაკი ავტომატურად გამოჩნდება როგორც „მალე“.

export type ProjectCategory = 'websites' | 'apps' | 'games' | 'design'

export interface Project {
  id: string
  title: string
  description: string
  image: string
  category: ProjectCategory
  technologies: string[]
  github: string
  demo: string
}

export const projectCategories: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'ყველა' },
  { value: 'websites', label: 'ვებსაიტები' },
  { value: 'apps', label: 'აპლიკაციები' },
  { value: 'games', label: 'თამაშები' },
  { value: 'design', label: 'UI/UX დიზაინი' },
]

export const projects: Project[] = [
  {
    id: 'weather-site',
    title: 'ამინდის ვებსაიტი',
    description:
      'ვებსაიტი, რომელიც აჩვენებს მიმდინარე ამინდსა და კვირის პროგნოზს არჩეული ქალაქისთვის. აგებულია მარტივი, სუფთა ინტერფეისით.',
    image: '/images/project-weather.png',
    category: 'websites',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API'],
    github: '',
    demo: '',
  },
  {
    id: 'task-app',
    title: 'დავალებების მენეჯერი',
    description:
      'აპლიკაცია ყოველდღიური დავალებების დასაგეგმად — დამატება, მონიშვნა, ფილტრაცია და პროგრესის თვალყურის დევნება.',
    image: '/images/project-todo.png',
    category: 'apps',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    github: '',
    demo: '',
  },
  {
    id: 'snake-game',
    title: 'Snake თამაში',
    description:
      'კლასიკური „გველის“ თამაში ბრაუზერში — ქულების დათვლა, სირთულის დონეები და კლავიატურით მართვა.',
    image: '/images/project-game.png',
    category: 'games',
    technologies: ['JavaScript', 'Canvas', 'CSS'],
    github: '',
    demo: '',
  },
]
