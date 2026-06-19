import type { Post } from "@/types/post"

export const posts: Post[] = [
  {
    id: "1",
    title: "Getting Started with React 19",
    author: "Ali Hassan",
    slug: "getting-started-with-react-19",
    content: `<h2>Introduction</h2>
<p>React 19 brings a host of exciting new features that make building modern web applications even more intuitive. From the new compiler to server components reaching stability, it's an exciting time to be a React developer.</p>
<h2>What's New</h2>
<p>The React team has been hard at work improving performance and developer experience. Some highlights include:</p>
<ul>
  <li>The new React Compiler that automatically memoizes your components</li>
  <li>Improved hydration error messages for better debugging</li>
  <li>Actions API for simpler form handling</li>
  <li>Native support for document metadata</li>
</ul>
<h2>The React Compiler</h2>
<p>One of the most anticipated features is the React Compiler, which transforms your React code to automatically apply optimizations that previously required manual use of <code>useMemo</code>, <code>useCallback</code>, and <code>React.memo</code>. This means cleaner code with the same (or better) performance characteristics.</p>
<h2>Conclusion</h2>
<p>React 19 is a landmark release that reflects years of learning from the community. Whether you're building a small personal project or a large-scale application, these improvements will make your life easier.</p>`,
  },
  {
    id: "2",
    title: "Mastering TypeScript Generics",
    author: "Sara Khan",
    slug: "mastering-typescript-generics",
    content: `<h2>Why Generics Matter</h2>
<p>TypeScript generics are one of the most powerful tools in the language's arsenal. They allow you to write reusable, type-safe code that works across many different types without sacrificing the benefits of static typing.</p>
<h2>Basic Generics</h2>
<p>At their simplest, generics allow you to write a function or class that can work with any type while still maintaining type safety:</p>
<pre><code>function identity&lt;T&gt;(arg: T): T {
  return arg;
}</code></pre>
<h2>Generic Constraints</h2>
<p>Sometimes you want to restrict the types that can be used with your generic. You can do this using constraints:</p>
<pre><code>function getLength&lt;T extends { length: number }&gt;(arg: T): number {
  return arg.length;
}</code></pre>
<h2>Real-World Applications</h2>
<p>Generics shine brightest when building reusable components like data fetching hooks, generic state managers, and utility functions that need to work with any type of data.</p>`,
  },
  {
    id: "3",
    title: "Building Beautiful UIs with Tailwind CSS v4",
    author: "Ahmed Raza",
    slug: "building-beautiful-uis-with-tailwind-css-v4",
    content: `<h2>The Tailwind v4 Revolution</h2>
<p>Tailwind CSS v4 represents a complete reimagining of how the framework works under the hood. With a new engine built on top of Lightning CSS, build times are dramatically faster and the configuration experience has been completely redesigned.</p>
<h2>CSS-First Configuration</h2>
<p>One of the biggest changes in v4 is moving configuration from a JavaScript file to CSS itself. You now define your design tokens directly in your CSS using the new <code>@theme</code> directive:</p>
<pre><code>@theme {
  --color-primary: oklch(0.5 0.2 240);
  --font-sans: 'Inter Variable', sans-serif;
}</code></pre>
<h2>Improved Performance</h2>
<p>The new Oxide engine provides up to 10x faster full builds and 100x faster incremental builds compared to v3. This means near-instant hot reloads during development.</p>
<h2>Getting Started</h2>
<p>Migrating to v4 is straightforward for most projects. The team has provided a comprehensive migration guide and an automated codemod to help with the transition.</p>`,
  },
  {
    id: "4",
    title: "State Management with Jotai",
    author: "Ali Hassan",
    slug: "state-management-with-jotai",
    content: `<h2>Atomic State Management</h2>
<p>Jotai takes an atomic approach to React state management. Instead of one large global store, you compose state from small, independent pieces called atoms. This leads to more predictable code and better performance since components only re-render when the atoms they depend on change.</p>
<h2>Creating Atoms</h2>
<p>Creating state with Jotai is simple:</p>
<pre><code>import { atom } from 'jotai'

const countAtom = atom(0)
const doubleAtom = atom((get) => get(countAtom) * 2)</code></pre>
<h2>Using Atoms in Components</h2>
<p>The <code>useAtom</code> hook works just like <code>useState</code> but pulls from the global atom store:</p>
<pre><code>function Counter() {
  const [count, setCount] = useAtom(countAtom)
  return &lt;button onClick={() => setCount(c => c + 1)}&gt;{count}&lt;/button&gt;
}</code></pre>
<h2>Why Jotai?</h2>
<p>Jotai is minimal, has no boilerplate, and integrates seamlessly with React Suspense and Concurrent Mode. It's an excellent choice for applications of any size.</p>`,
  },
  {
    id: "5",
    title: "A Deep Dive into React Router v7",
    author: "Sara Khan",
    slug: "deep-dive-react-router-v7",
    content: `<h2>React Router Reinvented</h2>
<p>React Router v7 merges the best of Remix into React Router itself, bringing first-class support for data loading, actions, and server rendering. This represents the biggest conceptual shift since React Router v4.</p>
<h2>File-Based Routing</h2>
<p>React Router v7 introduces an optional file-based routing convention, allowing you to co-locate your route definitions with your components. The framework mode makes this fully opt-in.</p>
<h2>Loader and Action Functions</h2>
<p>Drawing from Remix, routes can now export <code>loader</code> and <code>action</code> functions that run on the server (or client in SPA mode) to load and mutate data:</p>
<pre><code>export async function loader({ params }) {
  return fetch(\`/api/posts/\${params.id}\`);
}

export default function Post({ loaderData }) {
  return &lt;article&gt;{loaderData.title}&lt;/article&gt;;
}</code></pre>
<h2>Conclusion</h2>
<p>React Router v7 is a major step forward for the ecosystem. Whether you use it in framework mode or library mode, the improvements to data handling and performance are significant.</p>`,
  },
  {
    id: "6",
    title: "The Art of Clean Code",
    author: "Ahmed Raza",
    slug: "the-art-of-clean-code",
    content: `<h2>What Is Clean Code?</h2>
<p>Clean code is code that is easy to understand, easy to maintain, and easy to extend. It reads like well-written prose rather than a cryptic puzzle. Robert C. Martin's book "Clean Code" popularized many of the principles that have since become industry standards.</p>
<h2>Meaningful Names</h2>
<p>One of the most impactful things you can do is choose meaningful names for your variables, functions, and classes. A good name should reveal intent without needing a comment to explain it.</p>
<h2>Small Functions</h2>
<p>Functions should do one thing, and one thing only. If a function is doing more than one thing, it's a candidate for being split into smaller, more focused functions. A good rule of thumb is that a function should fit on a single screen.</p>
<h2>Comments</h2>
<p>The best comment is no comment — your code should be self-explanatory. When you do need comments, use them to explain <em>why</em> something is done, not <em>what</em> is done. The code itself shows what.</p>
<h2>Consistent Formatting</h2>
<p>Consistent formatting signals professionalism and makes a codebase far easier to navigate. Use automated tools like Prettier to enforce consistent style without manual effort.</p>`,
  },
]
