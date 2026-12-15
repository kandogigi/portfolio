// განათლების, გამოცდილების, კურსებისა და სერტიფიკატების მონაცემები.

export interface EducationEntry {
  school: string
  grade: string
  period: string
  description: string
}

export interface ExperienceEntry {
  title: string
  type: 'პროგრამირება' | 'სასკოლო პროექტი' | 'პირადი პროექტი' | 'პრაქტიკა'
  period: string
  description: string
}

export interface Course {
  name: string
  platform: string
  completed: string
}

export interface Certificate {
  name: string
  issuer: string
  date: string
  image: string
}

export const education: EducationEntry[] = [
  {
    school: 'სკოლის დასახელება',
    grade: 'X კლასი',
    period: '2015 — დღემდე',
    description: 'ვსწავლობ ზუსტი და საბუნებისმეტყველო მეცნიერებების მიმართულებით, განსაკუთრებით მაინტერესებს მათემატიკა და ინფორმატიკა.',
  },
]

export const experience: ExperienceEntry[] = [
  {
    title: 'პროგრამირების დაწყება',
    type: 'პროგრამირება',
    period: '2023',
    description: 'პირველი ნაბიჯები HTML-ში, CSS-სა და Python-ში. პატარა სკრიპტების და სტატიკური გვერდების შექმნა.',
  },
  {
    title: 'სკოლის ვებსაიტის პროტოტიპი',
    type: 'სასკოლო პროექტი',
    period: '2024',
    description: 'კლასელებთან ერთად შევქმენით სკოლის ღონისძიებების გვერდის პროტოტიპი — ვიყავი პასუხისმგებელი ფრონტენდზე.',
  },
  {
    title: 'პირადი პროექტები',
    type: 'პირადი პროექტი',
    period: '2024 — დღემდე',
    description: 'ვაკეთებ საკუთარ ვებსაიტებს, აპლიკაციებსა და თამაშებს, რომ ვისწავლო JavaScript, React და Git.',
  },
  {
    title: 'პრაქტიკული საქმიანობა',
    type: 'პრაქტიკა',
    period: '2025',
    description: 'მონაწილეობა ჰაკათონებსა და კოდის კლუბში, სადაც ვამოხსნით ალგორითმულ ამოცანებს გუნდურად.',
  },
]

export const courses: Course[] = [
  { name: 'Responsive Web Design', platform: 'freeCodeCamp', completed: '2024 წლის მარტი' },
  { name: 'JavaScript საფუძვლები', platform: 'Codecademy', completed: '2024 წლის ივნისი' },
  { name: 'Python დამწყებთათვის', platform: 'Coursera', completed: '2024 წლის სექტემბერი' },
]

export const certificates: Certificate[] = [
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: '2024',
    image: '/images/certificate-1.png',
  },
  {
    name: 'Python დამწყებთათვის',
    issuer: 'Coursera',
    date: '2024',
    image: '/images/certificate-2.png',
  },
]
