// seed.js — Run with: node seed.js
// Populates MongoDB with sample users and blogs for testing

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Blog = require('./models/Blog');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/blogplatform';

const sampleUsers = [
  { name: 'Arjun Sharma', email: 'arjun@demo.com', password: 'demo123' },
  { name: 'Priya Mehta', email: 'priya@demo.com', password: 'demo123' },
  { name: 'Carlos Rivera', email: 'carlos@demo.com', password: 'demo123' },
  { name: 'Sophie Martin', email: 'sophie@demo.com', password: 'demo123' },
];

const sampleBlogs = [
  {
    title: 'The Art of Mindful Coding: Why Slow is Sometimes Fast',
    content: `<h2>Introduction</h2><p>In a world obsessed with shipping fast, we often forget that <strong>quality beats quantity</strong> in the long run. Mindful coding is not about writing code slowly — it's about writing code <em>thoughtfully</em>.</p><h2>What is Mindful Coding?</h2><p>Mindful coding means being fully present when you write code. It means understanding the problem before you type a single line. It means asking "why" before "how".</p><h2>Practical Tips</h2><ul><li>Read the requirements twice before starting</li><li>Sketch your solution on paper first</li><li>Write tests before implementation (TDD)</li><li>Review your own PR before requesting reviews</li></ul><p>The developers who deliver the best long-term value are rarely the fastest typists. They're the clearest thinkers.</p>`,
    language: 'en',
    tags: 'coding,mindfulness,productivity,software',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop',
    authorIndex: 0
  },
  {
    title: 'भारत की डिजिटल क्रांति: एक नई सुबह',
    content: `<h2>परिचय</h2><p>भारत आज डिजिटल क्षेत्र में एक महाशक्ति बन रहा है। UPI से लेकर Aadhaar तक, हमारी डिजिटल पहचान दुनिया में अनोखी है।</p><h2>UPI की सफलता</h2><p>यूनिफाइड पेमेंट्स इंटरफेस (UPI) ने भारत में डिजिटल भुगतान को <strong>आम आदमी</strong> तक पहुंचाया है। आज भारत में हर महीने अरबों UPI लेनदेन होते हैं।</p><h2>भविष्य की दिशा</h2><p>AI, क्लाउड कंप्यूटिंग और 5G के साथ भारत का डिजिटल भविष्य बेहद उज्जवल है। हमारे युवा इंजीनियर और डेवलपर्स इस बदलाव के असली नायक हैं।</p><p>डिजिटल इंडिया सिर्फ एक सपना नहीं, बल्कि आज की हकीकत है।</p>`,
    language: 'hi',
    tags: 'india,digital,technology,hindi',
    coverImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop',
    authorIndex: 1
  },
  {
    title: 'La Magia de JavaScript Moderno',
    content: `<h2>¿Por qué JavaScript en 2024?</h2><p>JavaScript ha evolucionado enormemente. Con ES2023 y más allá, el lenguaje ofrece características que antes requerían librerías externas.</p><h2>Características Modernas</h2><ul><li><strong>Optional Chaining (?.):</strong> Accede a propiedades profundas sin errores</li><li><strong>Nullish Coalescing (??):</strong> Manejo elegante de valores nulos</li><li><strong>Top-Level Await:</strong> Async más limpio en módulos</li></ul><h2>El Futuro es Brillante</h2><p>Con el auge de Node.js, Deno y Bun, JavaScript domina tanto el frontend como el backend. Es el lenguaje más versátil del mundo.</p>`,
    language: 'es',
    tags: 'javascript,programming,web,español',
    coverImage: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop',
    authorIndex: 2
  },
  {
    title: 'Building Scalable REST APIs with Node.js and Express',
    content: `<h2>Why REST APIs Matter</h2><p>REST APIs are the backbone of modern web applications. A well-designed API can serve millions of users without breaking a sweat.</p><h2>Core Principles</h2><p>Good API design follows these rules:</p><ul><li>Use proper HTTP methods (GET, POST, PUT, DELETE)</li><li>Return consistent JSON responses</li><li>Implement proper error handling with meaningful status codes</li><li>Version your API from day one</li></ul><h2>Performance Tips</h2><p>For a scalable Node.js API, consider: <strong>connection pooling</strong> for databases, <strong>caching</strong> with Redis for hot data, and <strong>rate limiting</strong> to prevent abuse.</p><h2>Security Checklist</h2><ul><li>Always use HTTPS in production</li><li>Validate all input data</li><li>Use JWT tokens with proper expiry</li><li>Implement CORS correctly</li></ul>`,
    language: 'en',
    tags: 'nodejs,express,api,backend,javascript',
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&auto=format&fit=crop',
    authorIndex: 0
  },
  {
    title: "L'Intelligence Artificielle Change Notre Monde",
    content: `<h2>Une Révolution Sans Précédent</h2><p>L'intelligence artificielle transforme chaque secteur de notre économie et de notre société. Des soins de santé à la finance, aucun domaine n'est épargné.</p><h2>Les Grands Modèles de Langage</h2><p>Les LLMs comme GPT et Claude représentent une avancée majeure. Ils peuvent <strong>rédiger du code</strong>, analyser des documents complexes et même créer de l'art.</p><h2>Défis Éthiques</h2><p>Cependant, cette révolution pose des questions importantes: comment préserver l'emploi humain? Comment garantir l'équité algorithmique? Ces défis nécessitent une réflexion collective urgente.</p>`,
    language: 'fr',
    tags: 'ai,intelligence artificielle,technologie,français',
    coverImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&auto=format&fit=crop',
    authorIndex: 3
  },
  {
    title: 'MongoDB Deep Dive: Aggregation Pipelines Explained',
    content: `<h2>What Are Aggregation Pipelines?</h2><p>MongoDB's aggregation pipeline is one of its most powerful features. It allows you to process and transform documents through a series of stages.</p><h2>Common Pipeline Stages</h2><ul><li><strong>$match:</strong> Filter documents (like WHERE in SQL)</li><li><strong>$group:</strong> Group and aggregate data</li><li><strong>$project:</strong> Shape your output documents</li><li><strong>$lookup:</strong> Join data from other collections</li><li><strong>$sort & $limit:</strong> Order and paginate results</li></ul><h2>Real World Example</h2><p>Imagine you want to find the top 5 authors by average blog rating. With aggregation, this becomes a clean pipeline: match published blogs, group by author, calculate average rating, sort descending, and limit to 5.</p><p>This is <em>far more efficient</em> than doing this in application code.</p>`,
    language: 'en',
    tags: 'mongodb,database,nosql,backend',
    coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop',
    authorIndex: 1
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Blog.deleteMany({});
    console.log('🗑  Cleared existing data');

    // Create users (password will be hashed by pre-save hook)
    const createdUsers = await User.create(sampleUsers);
    console.log(`👤 Created ${createdUsers.length} users`);

    // Create blogs
    for (const blogData of sampleBlogs) {
      const { authorIndex, ...data } = blogData;
      const author = createdUsers[authorIndex];

      const plainText = data.content.replace(/<[^>]+>/g, '');
      const excerpt = plainText.substring(0, 200) + '...';
      const tags = data.tags.split(',').map(t => t.trim());

      const blog = await Blog.create({
        ...data,
        tags,
        excerpt,
        author: author._id,
        views: Math.floor(Math.random() * 500) + 10,
      });

      // Add some sample ratings
      const raters = createdUsers.filter((_, i) => i !== authorIndex);
      for (const rater of raters) {
        blog.ratings.push({
          user: rater._id,
          value: Math.floor(Math.random() * 2) + 4 // 4 or 5
        });
      }
      // Add some likes
      blog.likes = raters.slice(0, Math.floor(Math.random() * raters.length) + 1).map(u => u._id);
      await blog.save();
    }

    console.log(`📝 Created ${sampleBlogs.length} blogs with ratings and likes`);

    console.log('\n🎉 Seed complete! Test accounts:');
    sampleUsers.forEach(u => console.log(`   📧 ${u.email}  🔑 ${u.password}`));

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();
