// შეცვალე ეს მონაცემები შენი ინფორმაციით. ცარიელი ბმულები ("") საიტზე
// აჩვენებს „ბმული მალე დაემატება“ მდგომარეობას.

export type SkillIcon = 'html' | 'css' | 'js' | 'python' | 'git' | 'react' | 'figma' | 'terminal'

export interface Skill {
  name: string
  level: 'საწყისი' | 'საშუალო' | 'კარგი'
  description: string
  icon: SkillIcon
}

export const profile = {
  firstName: 'გიგი',
  lastName: 'კანდელაკი',
  fullName: 'გიგი კანდელაკი',
  initials: 'გკ',
  role: 'მოსწავლე | დამწყები პროგრამისტი',
  location: 'თბილისი, საქართველო',
  intro:
    'ვარ მოსწავლე, რომელსაც უყვარს ვებსაიტების, პატარა აპლიკაციებისა და თამაშების შექმნა. ყოველდღე ვსწავლობ რაიმე ახალს და ვცდილობ, ჩემი იდეები სუფთა და ლამაზ კოდად ვაქციო.',
  about:
    'პროგრამირებით სკოლაში დავინტერესდი, როცა პირველი HTML გვერდი შევქმენი. მას შემდეგ ვსწავლობ JavaScript-სა და Python-ს, ვაკეთებ პირად პროექტებს და ვეცნობი თანამედროვე ინსტრუმენტებს, როგორიცაა React და Git.',
  availability: 'ღია ვარ ახალი პროექტებისა და სტაჟირებისთვის',
}

export const socials = {
  github: 'https://github.com/kandogigi',
  email: 'kandogigi@gmail.com',
}

export const skills: Skill[] = [
  { name: 'HTML', level: 'კარგი', description: 'სემანტიკური და ხელმისაწვდომი მარკაპი', icon: 'html' },
  { name: 'CSS', level: 'კარგი', description: 'Flexbox, Grid, Responsive დიზაინი', icon: 'css' },
  { name: 'JavaScript', level: 'საშუალო', description: 'DOM, ფუნქციები, ასინქრონული კოდი', icon: 'js' },
  { name: 'Python', level: 'საშუალო', description: 'ალგორითმები, სკრიპტები, პატარა თამაშები', icon: 'python' },
  { name: 'React', level: 'საწყისი', description: 'კომპონენტები, state და props', icon: 'react' },
  { name: 'Git & GitHub', level: 'საწყისი', description: 'ვერსიების კონტროლი და თანამშრომლობა', icon: 'git' },
  { name: 'Figma', level: 'საწყისი', description: 'მარტივი UI მაკეტები და პროტოტიპები', icon: 'figma' },
  { name: 'Terminal', level: 'საწყისი', description: 'ბრძანებების ხაზი და ხელსაწყოები', icon: 'terminal' },
]

export const interests = [
  { title: 'ვებ დეველოპმენტი', description: 'ლამაზი და სწრაფი ვებსაიტების აწყობა თანამედროვე ტექნოლოგიებით.' },
  { title: 'თამაშების შექმნა', description: 'პატარა ბრაუზერული და Python თამაშები, ლოგიკა და ანიმაცია.' },
  { title: 'UI/UX დიზაინი', description: 'მოხერხებული ინტერფეისები, რომლებიც ადამიანებს მარტივად ესმით.' },
  { title: 'ალგორითმები', description: 'ამოცანების ამოხსნა და ოლიმპიადისთვის მომზადება.' },
]
