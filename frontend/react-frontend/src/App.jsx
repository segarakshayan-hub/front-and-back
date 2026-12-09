import { useEffect, useState } from 'react'
import heroImage from './assets/edulearn/01_hero_student_books.jpg'
import figmaCourseImage from './assets/edulearn/04_course_figma.jpg'
import './assets/edulearn/output.css'
import { getArticles, getStrapiMediaUrl } from './api'

const steps = [
  {
    icon: '⌕',
    title: 'Set Your Plan',
    description: 'Stay organized and create a clear plan for what you want to learn.',
    color: 'text-[#2698ed]',
    background: 'bg-[#effbff]',
  },
  {
    icon: '▤',
    title: 'Find Your Course',
    description: 'Explore focused courses and find the right next step for you.',
    color: 'text-[#f5b52d]',
    background: 'bg-[#fffcef]',
  },
  {
    icon: '▦',
    title: 'Book Your Seat',
    description: 'Choose a course and reserve your place in the next session.',
    color: 'text-purple-500',
    background: 'bg-[#f4f3fc]',
  },
  {
    icon: '✦',
    title: 'Get Certified',
    description: 'Build your skills and celebrate your progress with a certificate.',
    color: 'text-pink-500',
    background: 'bg-[#fff3f3]',
  },
]

const testimonials = [
  { name: 'Alex Goncharav', location: 'Los Angeles, CA' },
  { name: 'Andrew Smith', location: 'Fort Mill, SC' },
]

const footerGroups = [
  { title: 'Quick Links', links: ['Home', 'About', 'Courses'] },
  { title: 'Courses', links: ['Web Design', 'Programming', 'Graphic Design'] },
  { title: 'Contact', links: ['Email', 'Phone', 'Address'] },
]

function ActionButton({ children, className = '' }) {
  return (
    <button
      className={`bg-[#2698ed] text-white border-0 px-[22px] py-3 rounded-full cursor-pointer ${className}`}
      type="button"
    >
      {children}
    </button>
  )
}

function App() {
  const [articles, setArticles] = useState([])
  const [articlesLoading, setArticlesLoading] = useState(true)
  const [articlesError, setArticlesError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    getArticles(controller.signal)
      .then(setArticles)
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setArticlesError(error.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setArticlesLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <>
      <header
        className="flex justify-between items-center px-[9%] py-5 max-[768px]:flex-wrap max-[768px]:gap-[15px] max-[480px]:justify-center"
        id="home"
      >
        <a className="text-[#268fca] text-[26px] font-bold no-underline" href="#home">
          EduLearn
        </a>

        <nav
          aria-label="Main navigation"
          className="flex justify-between items-center gap-[30px] max-[768px]:gap-3 max-[768px]:flex-wrap max-[480px]:justify-center"
        >
          <a className="text-sm no-underline text-[#222]" href="#home">Home</a>
          <a className="text-sm no-underline text-[#222]" href="#about">About</a>
          <a className="text-sm no-underline text-[#222]" href="#courses">Courses</a>
          <a className="text-sm no-underline text-[#222]" href="#contact">Contact</a>
        </nav>

        <ActionButton>Login</ActionButton>
      </header>

      <main>
        <section className="px-[9%] py-[0px]" id="about">
          <div className="flex items-center bg-[#fffdf1] min-h-[420px] max-[768px]:flex-col max-[768px]:text-center">
            <div className="w-1/2 max-[768px]:w-full">
              <h1 className="text-[42px] mb-5 max-[768px]:text-[32px] max-[480px]:text-[28px] px-[5%]">
                A NEW WAY of <br />
                Digital Literacy
              </h1>
              <p className="text-[#777] text-sm leading-[1.7] mb-5 px-[5%]">
                Learn new skills and improve your knowledge.
              </p>
              <div>
                <a
                  className="cta-link bg-[#2698ed] text-white no-underline border-0 px-[22px] py-3 rounded-full cursor-pointer px-[5%]"
                  href="#courses"
                >
                  Get Started
                </a>
                <a
                  aria-label="Explore courses"
                  className="cta-link bg-[#f5b52d] text-white no-underline border-0 ml-[10px] px-4 py-3 rounded-full cursor-pointer px-[5%]"
                  href="#courses"
                >
                  ▶
                </a>
              </div>
              <div className="flex flex-wrap gap-[15px] mt-[25px] text-xs justify-start max-[768px]:justify-center">
                <span className="text-[#444]">Experienced mentors</span>
                <span className="text-[#444]">Quality videos</span>
                <span className="text-[#444]">Affordable prices</span>
              </div>
            </div>

            <div className="w-1/2 max-[768px]:w-full">
              <img alt="Student reading and studying" className="w-full object-cover" src={heroImage} />
            </div>
          </div>
        </section>

        <section
          aria-label="Trusted learning platforms"
          className="flex justify-around items-center shadow-[0_3px_20px_#eee] rounded-[15px] mx-[9%] p-[25px] max-[768px]:flex-wrap max-[768px]:gap-5"
        >
          <h2 className="text-[#aaa] text-xl">Udemy</h2>
          <h2 className="text-[#aaa] text-xl">coursera</h2>
          <h2 className="text-[#aaa] text-xl">Facebook</h2>
          <h2 className="text-[#aaa] text-xl">Google</h2>
        </section>

        <section className="px-[9%] py-[60px] text-center">
          <h2 className="mb-[30px] text-[28px] font-bold">How it works</h2>
          <div className="grid grid-cols-4 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">
            {steps.map((step) => (
              <article
                className={`p-[25px_15px] rounded-[20px] ${step.background}`}
                key={step.title}
              >
                <p aria-hidden="true" className={`mb-[15px] ${step.color}`}>
                  {step.icon}
                </p>
                <h3 className="text-[15px] mb-[10px] font-bold">{step.title}</h3>
                <p className="text-xs text-[#777] leading-[1.6]">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="flex items-center gap-[50px] px-[9%] py-[60px] max-[768px]:flex-col">
          <div className="w-1/2 max-[768px]:w-full">
            <img
              alt="A learner studying with books"
              className="w-full rounded-[20px] object-cover"
              src={heroImage}
            />
          </div>
          <div className="w-1/2 max-[768px]:w-full">
            <h2 className="text-[30px] mb-5 font-bold max-[480px]:text-[25px]">
              Access to everything for everyone
            </h2>
            <p className="text-[#777] leading-[1.7] text-sm">
              Easy, secure access to digital learning resources should be the standard in education.
            </p>
            <ul className="grid grid-cols-2 gap-[15px] my-5 text-[13px]">
              <li>World-class</li>
              <li>Flexible</li>
              <li>Affordable</li>
              <li>Job-relevant</li>
            </ul>
            <a
              className="cta-link bg-[#2698ed] text-white no-underline border-0 px-[22px] py-3 rounded-full"
              href="#courses"
            >
              Get Started
            </a>
          </div>
        </section>

        <section className="px-[9%] py-[60px]" id="courses">
          <div className="flex justify-between items-center mb-[30px] max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-5">
            <div>
              <h2 className="text-[28px] mb-[10px] font-bold">Latest learning content</h2>
              <p className="text-[#777] text-[13px]">
                Explore the latest learning content published on EduLearn.
              </p>
            </div>
            <ActionButton>View More</ActionButton>
          </div>

          {articlesLoading && (
            <p className="text-[#777]" role="status">Loading latest content…</p>
          )}
          {articlesError && (
            <p className="text-[#b42318]" role="alert">
              Could not load content from Strapi: {articlesError}. Check the backend URL and public article permissions.
            </p>
          )}
          {!articlesLoading && !articlesError && articles.length === 0 && (
            <p className="text-[#777]">No published content is available yet.</p>
          )}
          {!articlesLoading && !articlesError && articles.length > 0 && (
            <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-1">
              {articles.map((article) => (
                <article
                  className="rounded-[20px] shadow-[0_3px_15px_#eee] overflow-hidden pb-5"
                  key={article.documentId || article.id}
                >
                  <img
                    alt={article.cover?.alternativeText || article.title}
                    className="w-full h-[180px] object-cover"
                    src={getStrapiMediaUrl(article.cover?.url) || figmaCourseImage}
                  />
                  <p className="text-xs text-[#888] m-3">{article.category?.name || 'Learning'}</p>
                  <h3 className="text-[15px] font-bold m-3">{article.title}</h3>
                  {article.description && (
                    <p className="text-xs text-[#777] mx-3">{article.description}</p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="px-[9%] py-[60px]">
          <h2 className="text-[28px] mb-[25px] font-bold">
            What our clients<br />
            are saying
          </h2>
          <div className="grid grid-cols-2 gap-[25px] max-[768px]:grid-cols-1">
            {testimonials.map((testimonial) => (
              <article
                className="p-[25px] shadow-[0_3px_20px_#f1f1f1] rounded-[15px]"
                key={testimonial.name}
              >
                <p aria-hidden="true" className="text-[#f3b52b] text-[28px]">“</p>
                <h3 className="text-[15px] font-bold">{testimonial.name}</h3>
                <p className="text-[#888]">{testimonial.location}</p>
                <p className="text-[13px] text-[#777] leading-[1.7] mt-5">
                  Easy, secure access to digital learning makes education more flexible.
                  Learning at home helps students build skills at their own pace.
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="text-center bg-[#2698ed] text-white mx-[9%] my-10 rounded-[25px] px-5 py-[60px]" id="newsletter">
          <h2 className="text-[28px] mb-[15px] font-bold max-[480px]:text-[22px]">
            Subscribe to our newsletter
          </h2>
          <p className="text-[13px] mb-[25px]">
            Stay up to date with education news. Subscribe for our latest updates.
          </p>
          <div className="flex justify-center max-[480px]:flex-col max-[480px]:items-center">
            <input
              aria-label="Email address"
              className="w-[250px] p-[13px] border-0 outline-none rounded-l-full text-[#222] max-[480px]:rounded-full"
              placeholder="Enter your email"
              type="email"
            />
            <button
              className="bg-[#f5b52d] text-white border-0 px-5 py-3 rounded-r-full max-[480px]:rounded-full max-[480px]:mt-2"
              type="button"
            >
              Subscribe
            </button>
          </div>
        </section>
      </main>

      <footer
        className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-10 px-[9%] py-[50px] max-[768px]:grid-cols-2 max-[480px]:gap-[25px]"
        id="contact"
      >
        <div>
          <a className="text-[#268fca] mb-[15px] text-[26px] font-bold no-underline" href="#home">
            EduLearn
          </a>
          <p className="text-[#777] text-[13px] mb-3">
            Learn new skills and build your future with EduLearn.
          </p>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-[15px] text-base font-bold">{group.title}</h3>
            {group.links.map((link) => (
              <p className="text-[#777] text-[13px] mb-3" key={link}>{link}</p>
            ))}
          </div>
        ))}
      </footer>
    </>
  )
}

export default App
