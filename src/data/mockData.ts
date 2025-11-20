import { Article, Category, Author } from '../types'

export const categories: Category[] = [
  { id: 'tech', name: 'Tech Heroes', color: '#007AFF', icon: '💻' },
  { id: 'design', name: 'Design Powers', color: '#FF2D55', icon: '🎨' },
  { id: 'tutorial', name: 'Tutorial Quest', color: '#34C759', icon: '📚' },
  { id: 'news', name: 'News Flash', color: '#FF9500', icon: '⚡' },
  { id: 'opinion', name: 'Hero Thoughts', color: '#AF52DE', icon: '💭' },
]

export const author: Author = {
  name: 'Captain Code',
  bio: 'A superhero developer fighting bugs and saving the web, one line of code at a time! 💪',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CaptainCode',
  role: 'Lead Superhero Developer',
}

export const articles: Article[] = [
  {
    id: '1',
    title: 'The Rise of Modern Web Heroes',
    excerpt: 'Discover how React and TypeScript became the ultimate duo in saving the web from chaos!',
    content: `# The Rise of Modern Web Heroes

In a world filled with legacy code and mounting technical debt, a new generation of heroes emerged...

## The Origin Story

It all started when JavaScript evolved. The old ways were crumbling, and the web needed saving. Enter **React** and **TypeScript** - the dynamic duo that would change everything!

### The Powers They Possess

1. **Component Reusability** - Build once, use everywhere
2. **Type Safety** - Catch villains (bugs) before they strike
3. **Performance** - Lightning-fast rendering speeds
4. **Developer Experience** - Tools that make you feel like a superhero

## The Battle Begins

Every project starts with a challenge. Sometimes it's a tight deadline, other times it's complex requirements. But with the right tools and mindset, any developer can become a hero.

### Key Lessons Learned

- Always write clean, maintainable code
- Test your superpowers (unit tests are your friends)
- Collaborate with your team of heroes
- Never stop learning new abilities

## The Future Awaits

The web continues to evolve, and so must we. New frameworks emerge, new patterns develop, and new challenges arise. But together, we'll face them all!

**Stay tuned for more adventures!** 🦸‍♂️`,
    author: 'Captain Code',
    date: '2024-01-15',
    category: 'tech',
    tags: ['React', 'TypeScript', 'Web Development'],
    coverImage: 'https://picsum.photos/seed/article1/800/600',
    readTime: 5,
  },
  {
    id: '2',
    title: 'Design Systems: Your Secret Weapon',
    excerpt: 'Learn how design systems can transform your workflow and make you unstoppable!',
    content: `# Design Systems: Your Secret Weapon

Every superhero needs their arsenal of tools. In the design world, that arsenal is called a Design System.

## What is a Design System?

A design system is a collection of reusable components, guided by clear standards, that can be assembled to build any number of applications.

### Components of Power

- **Color Palettes** - The emotional foundation
- **Typography** - Your voice in the digital world
- **Components** - Building blocks of greatness
- **Icons** - Visual shortcuts to understanding

## Building Your Arsenal

Creating a design system takes time, but the payoff is immense. Consistency, efficiency, and scalability become your new superpowers.

**POW!** Suddenly, creating new features becomes 10x faster! 💥`,
    author: 'Captain Code',
    date: '2024-01-18',
    category: 'design',
    tags: ['Design Systems', 'UI/UX', 'Productivity'],
    coverImage: 'https://picsum.photos/seed/article2/800/600',
    readTime: 4,
  },
  {
    id: '3',
    title: 'Mastering CSS Animations',
    excerpt: 'Bring your interfaces to life with smooth, performant animations that wow users!',
    content: `# Mastering CSS Animations

Motion is emotion. The right animation can transform a good interface into an unforgettable experience.

## The Animation Principles

1. **Duration** - Not too fast, not too slow
2. **Easing** - Natural movement curves
3. **Purpose** - Every animation should have meaning
4. **Performance** - 60fps or bust!

### CSS Transitions vs Animations

Transitions are perfect for simple state changes, while animations give you full control over keyframes.

## Performance Optimization

Always animate transform and opacity for the best performance. These properties are GPU-accelerated!

**ZOOM!** Watch your UI come alive! ✨`,
    author: 'Captain Code',
    date: '2024-01-20',
    category: 'tutorial',
    tags: ['CSS', 'Animations', 'Frontend'],
    coverImage: 'https://picsum.photos/seed/article3/800/600',
    readTime: 6,
  },
  {
    id: '4',
    title: 'State Management Showdown',
    excerpt: 'Redux vs Context vs Zustand - which state management solution is right for your project?',
    content: `# State Management Showdown

In the arena of state management, three champions stand tall. Let's break down their strengths!

## The Contenders

### Redux - The Veteran
Powerful, predictable, but with more boilerplate than a lawyer's office.

### Context API - The Native
Built into React, simple for small apps, but can cause performance issues at scale.

### Zustand - The Newcomer
Minimal, fast, and surprisingly powerful. The underdog that might just win it all!

## The Verdict

There's no one-size-fits-all solution. Choose based on your project's needs:
- Small app? Context might be enough
- Large enterprise app? Redux's structure helps
- Want simplicity and power? Try Zustand

**BOOM!** Pick your champion and build something amazing! 💪`,
    author: 'Captain Code',
    date: '2024-01-22',
    category: 'tech',
    tags: ['React', 'State Management', 'Redux'],
    coverImage: 'https://picsum.photos/seed/article4/800/600',
    readTime: 7,
  },
  {
    id: '5',
    title: 'The Art of Responsive Design',
    excerpt: 'Create interfaces that look stunning on any device, from smartwatch to 4K display!',
    content: `# The Art of Responsive Design

One design to rule them all! Responsive design isn't just about making things smaller - it's about creating the best experience for every screen.

## Mobile First Strategy

Start small and scale up. This approach forces you to prioritize content and functionality.

### Breakpoint Best Practices

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Laptop**: 769px - 1024px
- **Desktop**: 1025px+

## Flexible Grid Systems

CSS Grid and Flexbox are your best friends. They make responsive layouts a breeze!

## Testing Across Devices

Don't just resize your browser. Test on real devices to catch issues early.

**ZAP!** Your design now works everywhere! 📱💻`,
    author: 'Captain Code',
    date: '2024-01-25',
    category: 'design',
    tags: ['Responsive Design', 'CSS', 'Mobile'],
    coverImage: 'https://picsum.photos/seed/article5/800/600',
    readTime: 5,
  },
  {
    id: '6',
    title: 'TypeScript Tips & Tricks',
    excerpt: 'Level up your TypeScript game with these advanced patterns and techniques!',
    content: `# TypeScript Tips & Tricks

TypeScript is more than just JavaScript with types. It's a superpower that catches bugs before they happen!

## Advanced Type Patterns

### Utility Types
- Partial<T>
- Pick<T, K>
- Omit<T, K>
- Record<K, T>

These built-in utilities can save you tons of time!

## Generic Constraints

Make your functions flexible yet type-safe with well-designed generics.

## Type Guards

Custom type guards help TypeScript understand your code better and give you better autocomplete.

**BANG!** Your code is now bulletproof! 🛡️`,
    author: 'Captain Code',
    date: '2024-01-28',
    category: 'tutorial',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    coverImage: 'https://picsum.photos/seed/article6/800/600',
    readTime: 8,
  },
]

