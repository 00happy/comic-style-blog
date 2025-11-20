export interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  category: string
  tags: string[]
  coverImage: string
  readTime: number
}

export interface Category {
  id: string
  name: string
  color: string
  icon: string
}

export interface Author {
  name: string
  bio: string
  avatar: string
  role: string
}

export interface SoundEffect {
  text: string
  color: string
  rotation: number
}

