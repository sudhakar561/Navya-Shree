import Dotbutton from '../common/Dotbutton'
import navpic1 from "../../assets/Navya-pro2.jpg"
import navpic2 from "../../assets/Navya-pro4.jpg"
import navpic3 from "../../assets/Navya-pro5.webp"
import navpic4 from "../../assets/Navya-pro6.webp"
import rev1 from "../../assets/review1.avif"
import rev2 from "../../assets/review2.avif"
import rev3 from "../../assets/review3.avif"
import book1 from "../../assets/book1.webp"
import hbooks from '../../hbooks/hbooks'
import Button from '../common/Button'
import { MdStar } from "react-icons/md";
import { FaQ } from 'react-icons/fa6'
import FAQ from "../../shortfaq/shortfaq";

export default function Home() {
  return (
    <>

      <section className="hero_sec bg-[#f9eeee]">
        <div className="max-w-screen-xl mx-auto w-full h-screen bg-[url('/images/navya-banner.jpg')] bg-center bg-cover bg-no-repeat rounded-[25px] overflow-hidden">
          <div className='hero_cont text-white text-center w-full h-screen bg-[#311e1e85] bg-transparent-100 flex flex-col justify-center items-center gap-3'>
            <button className='text-[14px] bg-[#ffffff24] border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>✦ A World of Stories, Poetry & Imagination</button>
            <h1 className='text-7xl font-extrabold my-5'>Where Every Word <br className='md:block hidden' /> Tells a Story</h1>
            <p>Explore a world of emotions, imagination, heartfelt stories and beautiful poetry. <br className='md:block hidden' />Discover words that inspire, stories that connect, and moments that stay with you forever.</p>
            <div className='flex gap-3 my-4'>
              <button className='text-[14px] bg-primary border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>Explore My Books</button>
              <button className='text-[14px] bg-[#ffffff24] border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>Discover My Stories</button>
            </div>
            <div className='flex gap-3'>
              <button className='text-[14px] bg-[#ffffff24] border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>♡ Stories from the Heart</button>
              <button className='text-[14px] bg-[#ffffff24] border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>✍ Poetry & Creativity</button>
              <button className='text-[14px] bg-[#ffffff24] border-[1px] border-solid border-[#ffffff59] rounded-[99px] p-[5px_15px]'>✧ Words & Imagination</button>
            </div>
          </div>
        </div>
      </section>

      <section className="about_me_sec py-24 bg-[#f9eeee]">
        <div className="max-w-screen-xl mx-auto w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-15 items-center">

            {/* Left Content */}
            <div>
              <Dotbutton value="My Promise" />

              <h2 className='text-6xl font-bold my-6'>The Person Behind Every Story</h2>

              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit laborum assumenda numquam, itaque incidunt ipsa dolores et, dolorum debitis obcaecati voluptas atque iure veniam tempore quidem cumque alias enim tenetur? Nesciunt illo a voluptates sed nemo delectus fuga numquam omnis fugit, ratione eligendi voluptatibus accusamus libero doloribus quas ullam ex ipsam, cum facilis provident veniam maxime necessitatibus. Molestiae, pariatur doloremque! Repellendus vitae deserunt quae officiis impedit unde, corporis asperiores, nemo repudiandae officia suscipit tempore facilis laudantium quaerat iure veritatis cumque fugit iste fuga. Temporibus commodi provident quis rerum id. Dicta? Dolorem</p>

              {/* Statistics */}
              <div className="mt-14 grid grid-cols-2 gap-4">
                <div className="bg-red-100 border-1 border-red-200 rounded-xl p-7">
                  <h3 className="text-6xl font-extralight mb-3">10+</h3>
                  <p className='text-[15px]'>Writing Experience</p>
                </div>

                <div className="bg-red-100 border-1 border-red-200 rounded-xl p-7">
                  <h3 className="text-6xl font-extralight mb-3">15</h3>
                  <p className='text-[15px]'>Creative Publications</p>
                </div>
                <div className="bg-red-100 border-1 border-red-200 rounded-xl p-7">
                  <h3 className="text-6xl font-extralight mb-3">100%</h3>
                  <p className='text-[15px]'>Words and Storytelling</p>
                </div>
                <div className="bg-red-100 border-1 border-red-200 rounded-xl p-7">
                  <h3 className="text-6xl font-extralight mb-3">5+</h3>
                  <p className='text-[15px]'>Diverse Writing Style</p>
                </div>


              </div>
            </div>

            {/* Right Image */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src={navpic1}
                alt="Navya"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      <section id="book-collections" className='book_categories bg-red-200 py-24'>
        <div className='max-w-screen-xl mx-auto w-full'>
          <div className='md:w-[65%] w-full mx-auto text-center'>
            <div className='flex justify-center'>
              <Dotbutton value="Our Best Book Collections" />
            </div>
            <h2 className='text-6xl font-bold my-6'>Discover the Writer Behind the Words</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis beatae quas, ipsum quos qui corporis. Maiores non quos tempora cupiditate dolorum in quod error libero!</p>
          </div>
          <div className='grid md:grid-cols-4 grid-cols-1 gap-5 mt-10'>

            {hbooks.map((book, index) => (

              <div key={index} className='group bg-red-100 border-[1px] border-solid border-red-200 p-3 rounded-2xl shadow-amber-50 cursor-pointer hover:border-red-300 duration-100'>
                <div className='rounded-2xl overflow-hidden'>
                  <img src={book.image} alt={book.title} className='w-full' />
                </div>
                <div className='mt-3'>
                  <span className='bg-amber-50 text-[12px] border-[1px] border-solid border-red-200 rounded-2xl p-[5px_15px] group-hover:bg-red-300 group-hover:text-white duration-100'>{book.category}</span>
                  <h3 className='text-2xl font-bold my-3'>{book.title}</h3>
                  <p>{book.description}</p>
                  <div className='bg-red-200 p-3 rounded-2xl mt-3'>
                    <h6 className='font-bold'>{book.author}</h6>
                    <p className='text-[14px]'>Publshed <span className='text-primary'>{book.publisher}</span></p>
                  </div>
                </div>
              </div>

            ))}



          </div>
          <div className='mt-10 flex justify-center'>
            <Button value="Explore Book Collection" />
          </div>

        </div>
      </section>

      <section className='why_read_sec py-24 bg-red-100'>
        <div className='max-w-screen-xl mx-auto w-full'>
          <div className='grid md:grid-cols-2 gap-15 items-center'>
            <div className='left_pic-box overflow-hidden rounded-2xl'>
              <div className='overflow-hidden rounded-2xl'>
                <img src={navpic2} alt="" />
              </div>
              <div className='grid md:grid-cols-2 items-center gap-5 mt-5'>
                <div className='overflow-hidden rounded-2xl'>
                  <img src={navpic3} alt="" />
                </div>
                <div className='overflow-hidden rounded-2xl'>
                  <img src={navpic4} alt="" />
                </div>
              </div>
            </div>
            <div className='right_why'>
              <Dotbutton value="Why Read My Books?" />
              <h2 className='text-6xl font-bold my-6'>Every Book Tells Beautiful Stories</h2>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit laborum assumenda numquam, itaque incidunt ipsa dolores et, dolorum debitis obcaecati voluptas atque iure veniam tempore quidem cumque alias enim tenetur? Nesciunt illo a voluptates sed nemo delectus fuga numquam.</p>

              <div className='grid md:grid-cols-2 gap-5 iteams-center mt-10'>
                <div className='bg-amber-50 border-[1px] border-solid border-red-200 p-5 rounded-2xl shadow-2xs cursor-pointer hover:bg-red-100 hover:border-primary hover:translate-y-0.5 duration-300'>
                  <h3 className='text-[20px] font-bold mb-2'>Meaningful Storytelling</h3>
                  <p className='text-[14px] text-gray-500'>Every story carries a deeper meaning, connecting readers with real emotions and life experiences.</p>
                </div>
                <div className='bg-amber-50 border-[1px] border-solid border-red-200 p-5 rounded-2xl shadow-2xs cursor-pointer hover:bg-red-100 hover:border-primary hover:translate-y-0.5 duration-300'>
                  <h3 className='text-[20px] font-bold mb-2'>Emotional Connection</h3>
                  <p className='text-[14px] text-gray-500'>Words that touch the heart, inspire feelings, and create unforgettable reading experiences.</p>
                </div>
                <div className='bg-amber-50 border-[1px] border-solid border-red-200 p-5 rounded-2xl shadow-2xs cursor-pointer hover:bg-red-100 hover:border-primary hover:translate-y-0.5 duration-300'>
                  <h3 className='text-[20px] font-bold mb-2'>Fresh Perspectives</h3>
                  <p className='text-[14px] text-gray-500'>Explore new ideas, discover different viewpoints, and see life from a new perspective.</p>
                </div>
                <div className='bg-amber-50 border-[1px] border-solid border-red-200 p-5 rounded-2xl shadow-2xs cursor-pointer hover:bg-red-100 hover:border-primary hover:translate-y-0.5 duration-300'>
                  <h3 className='text-[20px] font-bold mb-2'>Thought-Provoking Ideas</h3>
                  <p className='text-[14px] text-gray-500'>Stories and words that encourage reflection, inspire imagination, and leave a lasting impression.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f9eeee] px-4 py-20 md:py-24">
        <div className="relative mx-auto grid max-w-screen-xl overflow-hidden rounded-[2rem] bg-[#321f20] text-white shadow-2xl shadow-[#6d202833] md:grid-cols-2">
          <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-36 right-1/3 h-80 w-80 rounded-full bg-[#d9827e]/20 blur-3xl" aria-hidden="true" />

          <div className="relative flex flex-col justify-center px-7 py-12 sm:px-12 md:px-14 md:py-16">

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-[#e9a6a4]">
              A little poetry for the heart
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Whispers of the <span className="text-[#e9a6a4]">Heart</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
              A beautiful collection of poems exploring love, emotions, and the deepest feelings of the human heart.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-white/15 py-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/50">Written by</p>
                <p className="mt-1 font-semibold">Navya Shree</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/50">Genre</p>
                <p className="mt-1 font-semibold">Poetry</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/50">Published</p>
                <p className="mt-1 font-semibold">4th Dec 2026</p>
              </div>
            </div>

            <a
              href="#book-collections"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:bg-[#a92b34] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9a6a4]"
            >
              Explore the collection
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#8d3037] via-[#64272d] to-[#321f20] px-8 py-12 md:min-h-[600px]">
            <div className="absolute inset-0 opacity-20" aria-hidden="true">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.28),transparent_58%)]" />
            </div>
            <div className="absolute right-8 top-8 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-sm sm:right-12 sm:top-12">
              Editor&apos;s pick
            </div>
            <div className="relative w-[min(70%,270px)] rotate-[-3deg] transition duration-500 hover:rotate-0 hover:scale-[1.03]">
              <div className="absolute -inset-4 rounded-lg bg-black/25 blur-xl" aria-hidden="true" />
              <img
                src={book1}
                alt="Cover of Whispers of the Heart by Navya Shree"
                className="relative aspect-[2/3] w-full rounded-md object-cover shadow-2xl shadow-black/50"
              />
            </div>
            <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#321f20]/60 px-4 py-3 backdrop-blur-md sm:bottom-12 sm:left-12">
              <span className="text-xl text-[#f3c778]" aria-hidden="true">✦</span>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">A collection of</p>
                <p className="font-semibold">Love, life & longing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-red-200 md:py-24'>
        <div className='max-w-screen-xl mx-auto'>

          <div className='md:w-[65%] w-full mx-auto text-center'>
            <div className='flex justify-center'>
              <Dotbutton value="Testimonials" />
            </div>
            <h2 className='text-6xl font-bold my-6'>Real Stories. Meaningful Progress.</h2>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Perferendis beatae quas, ipsum quos qui corporis. Maiores non quos tempora cupiditate dolorum in quod error libero!</p>
          </div>
          <div className='grid md:grid-cols-3 grid-cols-1 gap-5 items-center mt-10'>

            <div className='bg-yellow-50 border-[1px] border-solid border-red-300 p-8 rounded-2xl shadow-2xl hover:border-primary hover:shadow-red-100 hover:translate-y-1 duration-200 cursor-pointer'>
              <span className='flex text-yellow-300'><MdStar /><MdStar /><MdStar /><MdStar /><MdStar /></span>
              <div className='my-3'>
                <h2 className='text-xl font-bold mb-2'>Great Experience!</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime veritatis perspiciatis fugiat quis repudiandae dolorem eum animi, recusandae alias sapiente, commodi quia repellendus explicabo. Iure qui sequi minus necessitatibus quos.</p>
              </div>
              <div className='flex flex-2 gap-3 items-center review-avtar border-t-[1px] border-solid border-red-100 pt-4'>
                <div className='max-w-10 max-h-10 rounded-[50%] overflow-hidden border-2 border-solid border-primary'>
                  <img src={rev1} alt="" />
                </div>
                <div className='destination-rev'>
                  <h4 className='text-xl font-bold'>Olivia Reed</h4>
                  <p className='text-[#727272]'>Parent of a Junior Swimmer</p>
                </div>
              </div>
            </div>
            <div className='bg-primary border-[1px] border-solid border-red-300 p-8 rounded-2xl shadow-2xl hover:border-white hover:shadow-red-100 hover:translate-y-1 duration-200 cursor-pointer'>
              <span className='flex text-white'><MdStar /><MdStar /><MdStar /><MdStar /><MdStar /></span>
              <div className='my-3'>
                <h2 className='text-xl text-white font-bold mb-2'>Great Experience!</h2>
                <p className='text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime veritatis perspiciatis fugiat quis repudiandae dolorem eum animi, recusandae alias sapiente, commodi quia repellendus explicabo. Iure qui sequi minus necessitatibus quos.</p>
              </div>
              <div className='flex flex-2 gap-3 items-center review-avtar border-t-[1px] border-solid border-red-100 pt-4'>
                <div className='max-w-10 max-h-10 rounded-[50%] overflow-hidden border-2 border-solid border-white'>
                  <img src={rev2} alt="" />
                </div>
                <div className='destination-rev'>
                  <h4 className='text-xl font-bold text-white'>Olivia Reed</h4>
                  <p className='text-white'>Parent of a Junior Swimmer</p>
                </div>
              </div>
            </div>
            <div className='bg-yellow-50 border-[1px] border-solid border-red-300 p-8 rounded-2xl shadow-2xl hover:border-primary hover:shadow-red-100 hover:translate-y-1 duration-200 cursor-pointer'>
              <span className='flex text-yellow-300'><MdStar /><MdStar /><MdStar /><MdStar /><MdStar /></span>
              <div className='my-3'>
                <h2 className='text-xl font-bold mb-2'>Great Experience!</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime veritatis perspiciatis fugiat quis repudiandae dolorem eum animi, recusandae alias sapiente, commodi quia repellendus explicabo. Iure qui sequi minus necessitatibus quos.</p>
              </div>
              <div className='flex flex-2 gap-3 items-center review-avtar border-t-[1px] border-solid border-red-100 pt-4'>
                <div className='max-w-10 max-h-10 rounded-[50%] overflow-hidden border-2 border-solid border-primary'>
                  <img src={rev3} alt="" />
                </div>
                <div className='destination-rev'>
                  <h4 className='text-xl font-bold'>Olivia Reed</h4>
                  <p className='text-[#727272]'>Parent of a Junior Swimmer</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className='bg-red-100 md:py-24'>
        <div className='max-w-screen-xl mx-auto'>
          <div className='grid md:grid-cols-2 grid-cols-1 gap-20'>
            <div>
              <Dotbutton value="Frequently Asked Questions" />
              <h2 className='text-6xl font-bold my-6'>Everything You Need to Know</h2>
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Suscipit laborum assumenda numquam, itaque incidunt ipsa dolores et, dolorum debitis obcaecati voluptas atque iure veniam tempore quidem cumque alias enim tenetur? Nesciunt illo a voluptates sed nemo delectus.</p>
              <div className='mt-7 rounded-2xl overflow-hidden group cursor-pointer'>
                 <img  src="/images/navya-banner.jpg" alt="Navya Shree" className="w-full h-auto object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105" />
              </div>
            
            </div>
            <div>
              <FAQ />
            </div>
          </div>
        </div>
      </section>
      


    </>

  )
}
