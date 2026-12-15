// დაამატე ან შეცვალე პროექტები აქ. github და demo ბმულები დატოვე ცარიელი (""),
// სანამ რეალური ბმული არ გექნება — ღილაკი ავტომატურად გამოჩნდება როგორც „მალე“.

export type ProjectCategory = 'websites' | 'apps' | 'games'

export interface Project {
  id: string
  title: string
  description: string
  image: string
  category: ProjectCategory
  badge?: string
  technologies: string[]
  github: string
  demo: string
}

export const projectCategories: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'ყველა' },
  { value: 'websites', label: 'ვებსაიტები' },
  { value: 'apps', label: 'აპლიკაციები' },
  { value: 'games', label: 'თამაშები' },
]

export const projects: Project[] = [
  {
    id: 'schoolfixx',
    title: 'SchoolFix',
    badge: 'სასკოლო პროექტი',
    description:
      'სკოლის ციფრული სივრცე მოსწავლეებისა და დირექტორისთვის — ზარების ცხრილი, კალენდარი, ტესტები, პროგრესი, თვითმმართველობა და AI დამხმარე.',
    image: '/images/project-schoolfixx.png',
    category: 'websites',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    github: '',
    demo: 'https://schoolfixx.lovable.app/guest',
  },
  {
    id: 'sprinto',
    title: 'Sprinto',
    badge: 'AI კურსის საბოლოო პროექტი',
    description:
      'სპორტული და საბრძოლო აღჭურვილობის ონლაინ მაღაზია — კატეგორიები, კალათა, რაოდენობის მართვა, შეკვეთის გაფორმება და ღია/მუქი თემა.',
    image: '/images/project-sprinto.png',
    category: 'websites',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: '',
    demo: '/demos/sprinto/index.html',
  },
  {
    id: 'focus-timer',
    title: 'Focus — Pomodoro ტაიმერი',
    badge: 'Codecademy-ს საბოლოო პროექტი',
    description:
      'ფოკუსის ტაიმერი Pomodoro მეთოდით: 25 წუთი მუშაობა, შესვენებები, დასრულებული სესიების მთვლელი და დავალებების სია, რომელიც ბრაუზერში ინახება.',
    image: '/images/project-focus-timer.png',
    category: 'apps',
    technologies: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    github: '',
    demo: '/demos/focus-timer/index.html',
  },
  {
    id: 'snake-game',
    title: 'Snake თამაში',
    description:
      'კლასიკური „გველის“ თამაში ბრაუზერში — ქულები და რეკორდი, სამი სირთულის დონე, კლავიატურით, ღილაკებით ან swipe-ით მართვა.',
    image: '/images/project-snake.png',
    category: 'games',
    technologies: ['JavaScript', 'Canvas', 'CSS'],
    github: '',
    demo: '/demos/snake/index.html',
  },
]
